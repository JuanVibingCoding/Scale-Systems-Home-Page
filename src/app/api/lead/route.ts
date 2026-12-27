import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { correoAviso, correoConfirmacion, unaLinea, type DatosLead } from '@/lib/correos';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';
import { CORREO, SERVICIOS } from '@/lib/sitio';
import { getSupabase } from '@/lib/supabase';
import { avisaTelegram } from '@/lib/telegram';

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'contacto@resend.scalesystems.dev';
const NO_REPLY_EMAIL = 'no-reply@resend.scalesystems.dev';
const NOTIFY_EMAILS = (process.env.NOTIFY_EMAILS || 'ventas@scalesystems.dev').split(',').map((e) => e.trim()).filter(Boolean);

const NOMBRES: Record<string, string> = {
  ...Object.fromEntries(SERVICIOS.map((s) => [s.db, s.nombre])),
  consulting: 'Consultoría en IA',
  analytics: 'Analítica',
};

const texto = (max: number) => z.string().trim().max(max).optional().default('');

const Cuerpo = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre.').max(200),
  email: z.union([z.literal(''), z.string().trim().toLowerCase().email('El correo no es válido.').max(200)]).optional().default(''),
  phone: z.union([z.literal(''), z.string().trim().regex(/^[+\d][\d\s().-]{6,29}$/, 'El número no es válido.')]).optional().default(''),
  company: texto(200),
  service: texto(100),
  services: z.array(z.string().max(100)).max(5).optional().default([]),
  plan: texto(60),
  message: texto(5000),
  _hp: z.string().max(500).optional().default(''),
  utm_source: texto(200), utm_medium: texto(200), utm_campaign: texto(200), utm_term: texto(200), utm_content: texto(200),
  source: texto(500),
}).refine((d) => d.email || d.phone, { message: 'Escribe un correo o un número de WhatsApp.', path: ['email'] });

const permite = createRateLimiter(60_000, 5);

/** Guarda el contacto. Si el correo ya existe, agrega el mensaje nuevo al registro que ya estaba. */
async function guarda(fila: Record<string, unknown> & { email: string | null; message: string }) {
  const db = getSupabase();
  if (!db) return { guardado: false, repetido: false };
  const { error } = await db.from('leads').insert(fila);
  if (!error) return { guardado: true, repetido: false };
  if (error.code === '23505' && fila.email) {
    const { data } = await db.from('leads').select('id, message').eq('email', fila.email).maybeSingle();
    if (data) {
      const junto = `${data.message}\n\n--- Volvió a escribir el ${new Date().toISOString().slice(0, 10)} ---\n${fila.message}`;
      const r = await db.from('leads').update({ message: junto }).eq('id', data.id);
      if (!r.error) return { guardado: true, repetido: true };
      console.error('Error al actualizar el contacto repetido:', r.error);
    }
    return { guardado: false, repetido: true };
  }
  // 23502: la base todavía exige correo y la persona dejó solo WhatsApp (falta aplicar la migración 0002).
  console.error('Error al guardar el contacto:', error);
  return { guardado: false, repetido: false };
}

async function envia(resend: Resend, correo: Parameters<Resend['emails']['send']>[0]) {
  const { error } = await resend.emails.send(correo);
  if (error) throw new Error(error.message);
}

export async function POST(request: NextRequest) {
  if (!permite(getClientIp(request))) {
    return NextResponse.json({ error: 'Recibimos varios envíos seguidos. Intenta de nuevo en un minuto.' }, { status: 429 });
  }

  const leido = Cuerpo.safeParse(await request.json().catch(() => null));
  if (!leido.success) {
    const details = leido.error.flatten().fieldErrors;
    return NextResponse.json({ error: Object.values(details).flat()[0] || 'Revisa los datos.', details }, { status: 400 });
  }
  const d = leido.data;
  // Trampa para robots: una persona no ve este campo. Se responde igual que a un envío normal.
  if (d._hp) return NextResponse.json({ success: true });

  const elegidos = [...new Set([...d.services, d.service])].filter((s) => s in NOMBRES);
  const servicios = elegidos.map((s) => NOMBRES[s]).join(', ');
  const utm = [d.utm_source, d.utm_medium, d.utm_campaign, d.utm_term, d.utm_content].filter(Boolean).join(' / ');
  const lead: DatosLead = {
    nombre: d.name, correo: d.email || undefined, telefono: d.phone || undefined, empresa: d.company || undefined,
    servicios: servicios || undefined, plan: d.plan || undefined, mensaje: d.message || 'No escribió mensaje.', origen: d.source || utm || undefined,
  };
  // La tabla guarda un solo servicio: los demás y el plan quedan en el mensaje.
  const extra = [elegidos.length > 1 && `Servicios: ${servicios}`, d.plan && `Plan: ${d.plan}`].filter(Boolean).join('\n');

  let guardado = false, repetido = false, avisado = false;
  try {
    ({ guardado, repetido } = await guarda({
      name: d.name, email: d.email || null, phone: d.phone || null, company: d.company || null, service: elegidos[0] ?? null,
      message: extra ? `${lead.mensaje}\n\n${extra}` : lead.mensaje, source: lead.origen ?? null,
      ip_country: request.headers.get('x-vercel-ip-country'), user_agent: request.headers.get('user-agent') ?? '',
    }));
  } catch (e) {
    console.error('Error de conexión con Supabase:', e);
  }

  // Sale a la vez que el correo. Si uno falla, queda el otro.
  const telegram = avisaTelegram(lead, repetido);

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    try {
      await envia(resend, {
        from: `Scale Systems <${FROM_EMAIL}>`, to: NOTIFY_EMAILS, ...(d.email && { replyTo: d.email }),
        subject: `${repetido ? 'Volvió a escribir' : 'Nuevo contacto'}: ${unaLinea(d.name)}${servicios ? ` (${servicios})` : ''}`,
        html: correoAviso(lead, repetido, guardado),
      });
      avisado = true;
    } catch (e) {
      console.error('Error al avisar al equipo:', e);
    }
    avisado = (await telegram) || avisado;
    if (d.email && (guardado || avisado)) {
      try {
        await envia(resend, { from: `Scale Systems <${NO_REPLY_EMAIL}>`, replyTo: CORREO, to: [d.email], subject: 'Recibimos tu mensaje', html: correoConfirmacion(lead) });
      } catch (e) {
        console.error('Error al enviar la confirmación:', e);
      }
    }
  }

  avisado = (await telegram) || avisado;
  // Solo decimos "recibido" si el contacto quedó en algún lado.
  if (!guardado && !avisado) return NextResponse.json({ error: 'No pudimos enviar tu mensaje.' }, { status: 502 });
  return NextResponse.json({ success: true });
}
