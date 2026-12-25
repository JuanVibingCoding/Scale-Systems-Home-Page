import { SERVICIOS } from './sitio';

export const esCorreo = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const esTelefono = (v: string) => /^[+\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15;

export interface Falta { nombre?: string; contacto?: string }
export function revisa(nombre: string, contacto: string): Falta {
  const f: Falta = {};
  if (nombre.length < 2) f.nombre = 'Escribe tu nombre.';
  if (!esCorreo(contacto) && !esTelefono(contacto)) f.contacto = 'Escribe un número de WhatsApp o un correo, por ejemplo 0412 555 0134.';
  return f;
}

function origen() {
  const q = new URLSearchParams(location.search);
  const utm = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((k) => [k, (q.get(k) ?? '').slice(0, 200)]));
  let source = '';
  try {
    const ref = document.referrer && new URL(document.referrer).hostname;
    if (ref && ref !== location.hostname) source = `referral: ${ref}`;
  } catch { /* referrer inválido */ }
  // Con UTM, el servidor arma el origen a partir de ellos.
  return { ...utm, source: Object.values(utm).some(Boolean) ? '' : source || location.pathname };
}

/** Envía un contacto al equipo. Lo usan el formulario y el asistente. Si falla, lanza un error con un mensaje para la persona. */
export async function enviaLead(d: { nombre: string; contacto: string; servicios: number[]; plan?: string; mensaje: string; trampa: string }) {
  try {
    const r = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: d.nombre,
        ...(esCorreo(d.contacto) ? { email: d.contacto } : { phone: d.contacto }),
        services: d.servicios.map((i) => SERVICIOS[i].db),
        plan: d.plan ?? '',
        message: d.mensaje,
        _hp: d.trampa,
        ...origen(),
      }),
    });
    if (!r.ok) throw new Error((await r.json().catch(() => null))?.error || 'No pudimos enviar tu mensaje.');
  } catch (x) {
    throw x instanceof TypeError ? new Error('No hay conexión en este momento.') : x;
  }
}
