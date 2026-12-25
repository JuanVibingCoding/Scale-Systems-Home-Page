import { CAPACIDADES, EJEMPLOS_AUTO, MODALIDADES, PREGUNTAS_INICIO, PROCESOS, SERVICIO } from '@/content/servicios';
import { getAllPosts } from './blog';
import { CIUDAD, SERVICIOS } from './sitio';

const pares = (l: [string, string][]) => l.map(([a, b]) => `- ${a}: ${b}`).join('\n');

/**
 * Lo que sabe el asistente. Sale de los mismos textos que la web, así nunca se contradicen.
 * Todo es público a propósito: aunque alguien lograra que lo recite entero, no hay nada que filtrar.
 */
export const conocimiento = () => `
# LA EMPRESA
Agencia familiar de ${CIUDAD}. Trabaja con negocios de Venezuela de cualquier tamaño. El equipo suma más de 25 años haciendo páginas web.
Pide el diagnóstico quien quiera: es gratis y sales con una propuesta concreta.

# CUÁL SERVICIO CONVIENE
- Diseño web: no tiene página, la que tiene no trae clientes, depende solo de redes, no aparece en Google o necesita verse como una empresa seria.
- Automatización: copia datos a mano, usa Excel o cuadernos, se equivoca al facturar, tiene herramientas que no se conectan o todo depende de una persona.
- Chatbots con IA: recibe muchos mensajes, responde tarde, pierde ventas de noche o los fines de semana, o repite siempre las mismas respuestas.
Si aplican varios, recomienda empezar por el que le esté costando más ventas o más horas.
Si recibe pocos mensajes al día, un chatbot todavía no le hace falta: dilo con franqueza.

# SERVICIOS
${SERVICIOS.map((s, i) => `## ${s.nombre}
${SERVICIO[s.id].entrada}
${pares(SERVICIO[s.id].incluye.lista)}
Proceso: ${PROCESOS[i].etapas.map(([a, b]) => `${a}: ${b}`).join(' ')} ${PROCESOS[i].plazo}`).join('\n\n')}

## Formas de empezar en diseño web
${MODALIDADES.map((m) => `- ${m.t}: ${m.d} ${m.l.join(', ')}.`).join('\n')}

## Qué puede atender un chatbot
${pares(CAPACIDADES)}

## Ideas de automatización (son ejemplos, no clientes)
${EJEMPLOS_AUTO.map((e) => `- ${e.t}: ${e.reto} Se resuelve con: ${e.hacemos}`).join('\n')}

# PRECIOS
- Diseño web: por proyecto, según el tipo de página y lo que deba hacer. No hay un precio desde publicado.
- Automatización: por proyecto, según cuántas herramientas y procesos se conecten.
- Chatbots con IA: según diagnóstico. Depende de cuántos mensajes recibe el negocio y de lo que deba hacer el chatbot. No hay planes ni un precio desde publicado.

# CÓMO SE TRABAJA
- Formas de pago: transferencia, pago móvil y dólares por Binance.
- Los chatbots incluyen soporte y monitoreo del equipo.
- Horario del equipo: horario de oficina, de lunes a viernes. Responde en menos de 24 horas hábiles. El asistente de la página atiende siempre.
- Apps y sistemas a la medida: también se hacen (para computadora, web o teléfono). Primero hay reuniones para definir lo que se necesita y después sale la cotización. No hay precio de referencia ni plazo publicado.

# TRABAJOS
- Cuadral: sistema de punto de venta para restaurantes, en desarrollo.
- Kimia Martínez: portafolio web de una creadora de contenido de Valencia. https://kimia-martinez-portfolio.vercel.app
Por ahora son los únicos publicados.

# PREGUNTAS FRECUENTES
Cada grupo vale solo para ese servicio: no apliques a los chatbots lo que dice de automatización, ni al revés.
${[['General', PREGUNTAS_INICIO] as const, ...SERVICIOS.map((s) => [s.nombre, SERVICIO[s.id].preguntas] as const)].map(([t, l]) => `## ${t}\n${l.map((f) => `- ${f.q} ${f.a}`).join('\n')}`).join('\n')}

# LO QUE NO ESTÁ DEFINIDO AQUÍ
Otras formas de pago, si se paga por partes o por adelantado, descuentos, contratos y permanencia, garantías de resultados, qué cubre exactamente el soporte, las horas exactas de atención y si hay cupo para una fecha. Eso lo confirma el equipo.

# ARTÍCULOS DEL BLOG (en scalesystems.dev/blog)
${getAllPosts().map((p) => `- ${p.title}: ${p.respuesta || p.description}`).join('\n')}
`;
