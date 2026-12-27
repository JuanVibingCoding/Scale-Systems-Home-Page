import { unaLinea, type DatosLead } from './correos';
import { whatsappDe } from './crm';

const API = process.env.TELEGRAM_API_URL || 'https://api.telegram.org';
const recorta = (t: string, max: number) => (t.length > max ? `${t.slice(0, max)}… (sigue en el correo)` : t);

/** Texto del aviso. Va sin formato: lo que escribió la persona nunca se interpreta. Los datos llevan etiqueta porque el agente los lee al responder el aviso. */
export function textoAviso(d: DatosLead, repetido: boolean) {
  const filas: [string, string | undefined][] = [
    ['Nombre', d.nombre], ['WhatsApp', d.telefono], ['Correo', d.correo], ['Empresa', d.empresa], ['Servicios', d.servicios], ['Plan', d.plan], ['Llegó desde', d.origen],
  ];
  return [
    repetido ? 'Un contacto volvió a escribir' : 'Nuevo contacto de la página',
    filas.filter(([, v]) => v).map(([k, v]) => `${k}: ${unaLinea(v!)}`).join('\n'),
    `Mensaje de la persona:\n«${recorta(d.mensaje, 2500)}»`,
    d.telefono && `Escribirle: ${whatsappDe(d.telefono, `Hola, ${d.nombre.split(/\s+/)[0]}. Te escribo de Scale Systems.`)}`,
  ].filter(Boolean).join('\n\n');
}

/** Avisa por Telegram. Devuelve false si no está configurado o si falla: el correo sale igual. */
export async function avisaTelegram(d: DatosLead, repetido: boolean) {
  const clave = process.env.TELEGRAM_BOT_TOKEN?.trim(), chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!clave || !chat) return false;
  try {
    const r = await fetch(`${API}/bot${clave}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(4000),
      body: JSON.stringify({ chat_id: chat, text: textoAviso(d, repetido), link_preview_options: { is_disabled: true } }),
    });
    if (r.ok) return true;
    console.error('Telegram no aceptó el aviso:', r.status, (await r.json().catch(() => null))?.description);
  } catch (e) {
    // La dirección lleva la clave del bot: solo se registra el tipo de error.
    console.error('No se pudo avisar por Telegram:', e instanceof Error ? e.name : 'error');
  }
  return false;
}
