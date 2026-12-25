import { getAllPosts } from '@/lib/blog';
import { PREGUNTAS_INICIO, SERVICIO } from '@/content/servicios';
import { CIUDAD, CORREO, NOMBRE, SERVICIOS, SITE_URL, TELEFONO } from '@/lib/sitio';

export const dynamic = 'force-static';

/** Resumen del negocio para buscadores con IA (ChatGPT, Perplexity, Gemini…). */
export function GET() {
  const texto = `# ${NOMBRE}

> Agencia de ${CIUDAD}. Hace páginas web, automatizaciones y chatbots con IA para negocios de Venezuela. El equipo suma más de 25 años haciendo páginas web. El diagnóstico es gratis.

## Servicios

${SERVICIOS.map((s) => `- [${s.nombre}](${SITE_URL}/servicio/${s.id}): ${SERVICIO[s.id].resumen}`).join('\n')}

## Precios

- Diseño web: por proyecto.
- Automatización: por proyecto.
- Chatbots con IA: según diagnóstico. Depende de cuántos mensajes recibe el negocio y de lo que deba hacer el chatbot.
- El diagnóstico es gratis.

## Contacto

- WhatsApp: ${TELEFONO}
- Correo: ${CORREO}
- Formulario: ${SITE_URL}/#contacto

## Preguntas frecuentes

${PREGUNTAS_INICIO.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Artículos

${getAllPosts().map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join('\n')}
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
