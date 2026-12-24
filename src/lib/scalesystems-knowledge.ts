import { PREGUNTAS_INICIO, PROCESOS, SERVICIO } from '@/content/servicios';
import { CIUDAD, CORREO, PLANES, SERVICIOS, TELEFONO } from './sitio';

/** Lo que sabe el asistente. Sale de los mismos textos que la web, así nunca se contradicen. */
export const SCALE_SYSTEMS_KNOWLEDGE = `
## La empresa
Scale Systems, agencia de ${CIUDAD}. Trabaja con negocios de Venezuela de cualquier tamaño. El equipo suma más de 25 años haciendo páginas web.

## Contacto
- WhatsApp: ${TELEFONO}
- Correo: ${CORREO}
- Formulario al final de cualquier página ("Pedir diagnóstico gratis").
El diagnóstico es gratis y sin compromiso.

## Servicios
${SERVICIOS.map((s, i) => `### ${s.nombre}
${SERVICIO[s.id].entrada}
Incluye: ${SERVICIO[s.id].incluye.lista.map(([a, b]) => `${a} (${b})`).join(' ')}
Proceso: ${PROCESOS[i].etapas.map(([a, b]) => `${a}: ${b}`).join(' ')} ${PROCESOS[i].plazo}`).join('\n\n')}

## Precios
- Diseño web: por proyecto, según el tipo de página.
- Automatización: por proyecto, según las herramientas y procesos.
${PLANES.map((p) => `- Chatbot ${p.nombre}: ${p.precio}${p.mes ? ' al mes, en dólares' : ''}. ${p.lista.join(', ')}.`).join('\n')}

## Trabajos
- Cuadral: sistema de punto de venta para restaurantes, en desarrollo.
- Kimia Martínez: portafolio web de una creadora de contenido de Valencia.

## Preguntas frecuentes
${[...PREGUNTAS_INICIO, ...Object.values(SERVICIO).flatMap((s) => s.preguntas)].map((f) => `- ${f.q} ${f.a}`).join('\n')}
`;
