import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { z } from 'zod';
import { ESQUEMA, MAX_FUERA, MAX_MENSAJE, MAX_TURNOS, esAutentica, fichaDe, instrucciones, leeSalida, momento, problemaEn, sella, type Estado } from '@/lib/asistente';
import { FICHA_VACIA } from '@/lib/charla-tipos';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';

export const maxDuration = 30;

/** Si el primero está saturado o sin cupo, responde el siguiente. */
const MODELOS = [...new Set([process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash'])];
const SISTEMA = instrucciones();

const Cuerpo = z.object({
  mensaje: z.string().trim().min(1).max(MAX_MENSAJE),
  estado: z.object({
    charla: z.array(z.object({ de: z.enum(['persona', 'scale']), texto: z.string().min(1).max(1300) })).max(MAX_TURNOS * 2),
    fuera: z.number().int().min(0).max(99),
    ficha: z.object({ negocio: z.string().max(90), ciudad: z.string().max(90), problema: z.string().max(90), servicio: z.string().max(30) }),
    sello: z.string().max(100),
  }).nullish(),
  /** La página avisa que la persona ya ve el espacio para dejar sus datos, o ya los envió. Solo cambia el tono: no da ningún permiso. */
  datos: z.enum(['', 'pide', 'enviado']).optional().default(''),
});

const porMinuto = createRateLimiter(60_000, 10);
const porHora = createRateLimiter(3_600_000, 60);

/** Solo atiende a la propia página: otra web no puede usar el asistente a nuestra cuenta. */
function deOtroSitio(r: NextRequest) {
  if (r.headers.get('sec-fetch-site') === 'cross-site') return true;
  const origen = r.headers.get('origin');
  if (!origen) return false;
  try { return new URL(origen).host !== r.headers.get('host'); } catch { return true; }
}

export async function POST(request: NextRequest) {
  if (deOtroSitio(request)) return NextResponse.json({ error: 'No permitido.' }, { status: 403 });
  const ip = getClientIp(request);
  if (!porMinuto(ip) || !porHora(ip)) {
    return NextResponse.json({ error: 'Recibí muchos mensajes seguidos. Espera un minuto.' }, { status: 429 });
  }

  const datos = Cuerpo.safeParse(await request.json().catch(() => null));
  if (!datos.success) return NextResponse.json({ error: `Escribe un mensaje de hasta ${MAX_MENSAJE} letras.` }, { status: 400 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'El asistente no está disponible.' }, { status: 503 });

  const { mensaje, estado, datos: avance } = datos.data;
  const antes: Estado = estado && esAutentica(estado) ? { charla: estado.charla, fuera: estado.fuera, ficha: estado.ficha } : { charla: [], fuera: 0, ficha: FICHA_VACIA };

  const contesta = (respuesta: string, extra: { ficha?: Estado['ficha']; opciones?: string[]; fuera?: number; fin?: boolean; contacto?: boolean } = {}) =>
    NextResponse.json({
      respuesta, opciones: extra.opciones ?? [], fin: extra.fin ?? false, contacto: avance !== 'enviado' && (extra.contacto ?? extra.fin ?? false),
      estado: sella({
        charla: [...antes.charla, { de: 'persona' as const, texto: mensaje }, { de: 'scale' as const, texto: respuesta }].slice(-MAX_TURNOS * 2),
        fuera: extra.fuera ?? antes.fuera, ficha: extra.ficha ?? antes.ficha,
      }),
    });

  if (antes.fuera >= MAX_FUERA) return contesta('Hasta aquí llego con esos temas. Si quieres hablar de tu negocio, el equipo te lee por WhatsApp.', { fin: true });
  if (antes.charla.length >= MAX_TURNOS * 2) return contesta('Ya tenemos bastante para empezar. Lo mejor es que el equipo siga contigo desde aquí.', { fin: true });

  const dicho = [...antes.charla.filter((m) => m.de === 'persona').map((m) => m.texto), mensaje].join('\n');
  const contents = [...antes.charla, { de: 'persona', texto: mensaje }].map((m) => ({ role: m.de === 'persona' ? 'user' : 'model', parts: [{ text: m.texto }] }));

  const sistema = `${SISTEMA}\n\n${momento(avance)}`;
  const ia = new GoogleGenAI({ apiKey });
  const limite = Date.now() + 24_000;
  let aviso = '', descartes = 0, saturado = false;
  for (let k = 0; k < MODELOS.length && Date.now() < limite - 2000;) {
    try {
      const r = await ia.models.generateContent({
        model: MODELOS[k],
        contents,
        config: {
          systemInstruction: aviso ? `${sistema}\n\nTu intento anterior se descartó porque ${aviso}. Escríbelo de otra manera.` : sistema,
          maxOutputTokens: 3000, temperature: 0.9, responseMimeType: 'application/json', responseJsonSchema: ESQUEMA,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }, abortSignal: AbortSignal.timeout(Math.min(9_000, limite - Date.now())),
        },
      });
      const s = leeSalida(r.text);
      const mal = s ? problemaEn(s.respuesta, dicho) : `no tenía el formato pedido (${r.candidates?.[0]?.finishReason})`;
      if (s && !mal) {
        const fuera = s.tema === 'fuera';
        return contesta(s.respuesta, { ficha: fuera ? antes.ficha : fichaDe(s, antes.ficha), opciones: fuera ? [] : s.opciones, contacto: !fuera && s.contacto, fuera: antes.fuera + (fuera ? 1 : 0) });
      }
      console.warn(`Respuesta descartada (${MODELOS[k]}): ${mal}`);
      aviso = mal!;
      if (++descartes > 2) return contesta('Con esa no te quiero dar un dato equivocado. Déjame aquí tu nombre y tu WhatsApp, y te la responde el equipo.', { contacto: true });
    } catch (error) {
      const codigo = (error as { status?: number }).status;
      console.error(`Falló ${MODELOS[k]}:`, codigo ?? (error instanceof Error ? error.name : error));
      saturado ||= codigo === 429 || codigo === 503;
      k++;
    }
  }
  return NextResponse.json({ error: saturado ? 'Hay mucha gente escribiendo ahora mismo. Prueba en un minuto.' : 'No pude responder en este momento.' }, { status: saturado ? 503 : 502 });
}
