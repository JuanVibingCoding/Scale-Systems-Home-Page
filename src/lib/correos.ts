import { CIUDAD, SITE_URL, whatsapp } from './sitio';

const escapa = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Quita saltos de línea para usar un texto en el asunto. */
export const unaLinea = (t: string) => t.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80);

/** `previa` es el texto que se ve junto al asunto en la bandeja de entrada. */
function marco(titulo: string, cuerpo: string, previa = '') {
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:32px 16px;background:#f4f7fb;font-family:Figtree,Helvetica,Arial,sans-serif;color:#10131f">${previa && `<div style="display:none;max-height:0;overflow:hidden">${previa}</div>`}
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;margin:0 auto">
<tr><td style="background:#10131f;border-radius:24px 24px 0 0;padding:26px 32px"><img src="${SITE_URL}/logos/ScaleSystemsLogo250.png" alt="Scale Systems" width="190" style="display:block"></td></tr>
<tr><td style="background:#ffffff;border-radius:0 0 24px 24px;padding:30px 32px;font-size:16px;line-height:1.55"><h1 style="font-size:25px;line-height:1.2;margin:0 0 16px">${titulo}</h1>${cuerpo}</td></tr>
</table></body></html>`;
}

export interface DatosLead { nombre: string; correo?: string; telefono?: string; empresa?: string; servicios?: string; plan?: string; mensaje: string; origen?: string }

/** Aviso interno. Todo lo que escribió la persona va escapado. */
export function correoAviso(d: DatosLead, repetido: boolean, guardado: boolean) {
  const filas: [string, string | undefined][] = [['Nombre', d.nombre], ['Correo', d.correo], ['WhatsApp', d.telefono], ['Empresa', d.empresa], ['Servicios', d.servicios], ['Plan', d.plan], ['Origen', d.origen]];
  return marco(repetido ? 'Un contacto volvió a escribir' : 'Nuevo contacto',
    `${filas.filter(([, v]) => v).map(([k, v]) => `<p style="margin:0 0 6px"><span style="color:#4d5568">${k}:</span> <b>${escapa(v!)}</b></p>`).join('')}
<div style="background:#edf2fa;border-radius:18px;padding:16px 20px;margin-top:18px;white-space:pre-wrap">${escapa(d.mensaje)}</div>
${guardado ? '' : '<p style="margin:18px 0 0;color:#b3261e">Este contacto no se pudo guardar en la base de datos. Conserva este correo.</p>'}`);
}

/** "Diseño web, Automatización, Chatbots con IA" pasa a "diseño web, automatización y chatbots con IA". */
const enFrase = (s: string) => s.toLowerCase().replace(/\bia\b/g, 'IA').replace(/, ([^,]+)$/, ' y $1');

const SIGUE = ['Leemos lo que nos contaste.', 'Te escribimos a este correo para acordar una conversación corta.', 'Sales con una propuesta concreta. El diagnóstico es gratis.'];

/** Confirmación para la persona. No repite su mensaje: así nadie puede usar el formulario para mandar textos a terceros con nuestro nombre. */
export function correoConfirmacion(d: DatosLead) {
  const pila = d.nombre.split(/\s+/)[0];
  const saludo = /^[\p{L}'’-]{2,30}$/u.test(pila) ? `Gracias, ${escapa(pila)}` : 'Gracias por escribirnos';
  const sobre = d.servicios ? ` sobre <b>${escapa(enFrase(d.servicios))}</b>` : '';
  return marco(saludo,
    `<p style="margin:0 0 26px">Recibimos tu mensaje${sobre}. Te contactaremos en menos de 24 horas hábiles.</p>
<h2 style="font-size:18px;line-height:1.3;margin:0 0 12px">Qué sigue</h2>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:0 0 26px">${SIGUE.map((x, i) => `<tr><td style="width:32px;padding:0 0 12px;vertical-align:top;font-size:16px;line-height:1.5;font-weight:700;color:#2f49f5">${i + 1}</td><td style="padding:0 0 12px;vertical-align:top;font-size:16px;line-height:1.5">${x}</td></tr>`).join('')}</table>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;background:#edf2fa;border-radius:18px"><tr><td style="padding:22px 24px;font-size:16px;line-height:1.5"><p style="margin:0 0 16px">¿Quieres agregar algo o es urgente?</p><a href="${escapa(whatsapp('Hola, acabo de llenar el formulario de la página y quiero agregar algo.'))}" style="display:inline-block;background:#03fa6e;color:#10131f;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:27px">Escribir por WhatsApp</a></td></tr></table>
<p style="margin:26px 0 0;font-size:14px;color:#4d5568">Este correo es automático y no recibe respuestas.<br>Scale Systems, ${CIUDAD}. <a href="${SITE_URL}" style="color:#2f49f5">${SITE_URL.replace(/^https?:\/\//, '')}</a></p>`,
    'Te contactaremos en menos de 24 horas hábiles. Mira qué sigue.');
}
