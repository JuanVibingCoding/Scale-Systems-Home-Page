/** Datos del negocio en un solo lugar. Cambia aquí y se actualiza en toda la web. */
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://scalesystems.dev';
export const NOMBRE = 'Scale Systems';
export const DESCRIPCION = 'Hacemos páginas web, automatizaciones y chatbots con IA para negocios de Venezuela. Cuéntanos qué te frena y te decimos por dónde empezar. Diagnóstico gratis.';
export const CORREO = 'contacto@scalesystems.dev';
export const TELEFONO = '+58 422 485 5778';
export const TEL_E164 = '+584224855778';
export const CIUDAD = 'Valencia, Venezuela';
export const GA_ID = 'G-4NRHGDQC84';

/** Pega aquí los enlaces reales de tus redes y aparecerán en el pie y en los datos para Google. */
export const REDES: { nombre: string; url: string }[] = [];

export function whatsapp(texto?: string) {
  return `https://wa.me/${TEL_E164.slice(1)}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
}

/** Los tres servicios. `db` es el identificador que usa la tabla service_catalog de Supabase. */
export const SERVICIOS = [
  { id: 'diseno-web', nombre: 'Diseño web', corto: 'Diseño web', color: 'c1', db: 'web-dev', ancla: 'web' },
  { id: 'automatizacion', nombre: 'Automatización', corto: 'Automatización', color: 'c2', db: 'automation', ancla: 'automatizacion' },
  { id: 'chatbots', nombre: 'Chatbots con IA', corto: 'Chatbots', color: 'c3', db: 'ai-agents', ancla: 'chatbots' },
] as const;

export const PLANES = [
  { nombre: 'Starter', precio: '$97', mes: true, usd: 97, para: 'Para empezar a atender WhatsApp sin estar pendiente del teléfono.', lista: ['Hasta 1.000 conversaciones', 'WhatsApp', '2 integraciones', 'Agenda básica'] },
  { nombre: 'Professional', precio: '$247', mes: true, usd: 247, para: 'Para negocios que venden por WhatsApp y por Instagram.', lista: ['Hasta 10.000 conversaciones', 'WhatsApp e Instagram', '5 integraciones', 'Agenda avanzada y analítica'] },
  { nombre: 'Empresarial', precio: 'A medida', mes: false, usd: null, para: 'Para empresas con varios canales, CRM y mucho volumen.', lista: ['Conversaciones sin límite', 'Todos los canales', 'Integraciones sin límite, con CRM', 'Gerente de cuenta'] },
];

/** Evita que un "</script>" dentro de un texto rompa los datos estructurados. */
export function jsonLd(datos: object) {
  return { __html: JSON.stringify(datos).replace(/</g, '\\u003c') };
}
