import { CORREO, SITE_URL } from './sitio';

const escapa = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Quita saltos de línea para usar un texto en el asunto. */
export const unaLinea = (t: string) => t.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80);

function marco(titulo: string, cuerpo: string) {
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:32px 16px;background:#f4f7fb;font-family:Figtree,Helvetica,Arial,sans-serif;color:#10131f">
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

export function correoConfirmacion(d: DatosLead) {
  return marco(`Gracias, ${escapa(d.nombre.split(/\s+/)[0])}`,
    `<p style="margin:0 0 14px">Recibimos tu mensaje${d.servicios ? ` sobre <b>${escapa(d.servicios.toLowerCase())}</b>` : ''}. Te contactaremos en menos de 24 horas hábiles.</p>
<p style="margin:0;color:#4d5568">Este correo es automático. Si quieres agregar algo, escríbenos a <a href="mailto:${CORREO}" style="color:#2f49f5">${CORREO}</a>.</p>`);
}
