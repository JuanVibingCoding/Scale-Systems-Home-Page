/** Textos de las páginas de servicio, el proceso y las preguntas. Alimentan la web, los datos para Google y /llms.txt. */

export interface Pregunta { q: string; a: string }
type Par = [string, string];

export const PROCESOS: { etapas: Par[]; plazo: string }[] = [
  { etapas: [['Diagnóstico', 'Vemos qué te está costando tu página actual, o no tener una.'], ['Diseño', 'Apruebas un prototipo antes de que escribamos código.'], ['Desarrollo', 'La construimos rápida, segura y preparada para Google.'], ['Lanzamiento', 'La publicamos, medimos y la seguimos ajustando.']], plazo: 'El plazo depende del proyecto. En el diagnóstico te damos un cronograma claro.' },
  { etapas: [['Diagnóstico', 'Buscamos dónde se te va el tiempo o el dinero.'], ['Flujo', 'Definimos contigo cómo debe pasar la información.'], ['Integración', 'Conectamos las herramientas que ya usas.'], ['Ajuste', 'Medimos cómo funciona y corregimos las reglas.']], plazo: 'El plazo depende de cuántas herramientas conectemos. Lo sabes antes de empezar.' },
  { etapas: [['Diagnóstico', 'Revisamos qué te preguntan y a qué horas.'], ['Entrenamiento', 'Aprende tu catálogo, tus precios y tus políticas.'], ['Integración', 'Lo conectamos a WhatsApp, Instagram y tu página.'], ['Lanzamiento', 'Empieza a atender y le ajustamos el tono.']], plazo: 'De 2 a 3 semanas en promedio.' },
];

export const PREGUNTAS_INICIO: Pregunta[] = [
  { q: '¿Qué es Scale Systems?', a: 'Scale Systems es una agencia de Valencia, Venezuela. Hace páginas web, automatización de procesos y chatbots con IA para negocios de Venezuela. El equipo suma más de 25 años haciendo páginas web.' },
  { q: '¿Trabajan solo en Valencia?', a: 'No. Estamos en Valencia, Carabobo, y trabajamos con negocios de toda Venezuela.' },
  { q: '¿Cuánto cuestan sus servicios?', a: 'Depende de lo que necesites. Las páginas web y la automatización se cobran por proyecto. El precio de un chatbot depende de cuánto te escriben y de lo que deba hacer. El diagnóstico es gratis y sales con una propuesta concreta.' },
  { q: 'Ya tengo Instagram. ¿Necesito una página?', a: 'Las redes sirven para que te conozcan. Una página te da control sobre tus datos, tu diseño y la forma de comprar, sin depender del algoritmo.' },
  { q: 'Mi página no trae clientes. ¿Qué harían?', a: 'Empezamos con una auditoría de velocidad, experiencia y estructura. Después rediseñamos sobre lo que ya funciona.' },
  { q: '¿Tengo que cambiar mis herramientas?', a: 'No necesariamente. Conectamos las que ya usas y solo recomendamos cambiar una cuando no se puede integrar.' },
  { q: '¿Pueden facturar con la tasa BCV?', a: 'Sí. El sistema calcula el monto en bolívares según la tasa del día.' },
  { q: '¿Cuánto tarda un chatbot?', a: 'De 2 a 3 semanas en promedio, con diagnóstico, entrenamiento, integración y lanzamiento.' },
  { q: '¿Esto reemplaza a mi equipo?', a: 'No. Quita el trabajo repetitivo para que tu gente venda, negocie y atienda los casos difíciles.' },
];

export interface Servicio {
  meta: { titulo: string; descripcion: string };
  h1: string;
  corte?: string;
  entrada: string;
  cta: string;
  resumen: string;
  males: { titulo: string; lista: Par[] };
  incluye: { titulo: string; lista: Par[] };
  preguntas: Pregunta[];
}

export const SERVICIO: Record<string, Servicio> = {
  'diseno-web': {
    meta: { titulo: 'Diseño de páginas web en Valencia, Venezuela', descripcion: 'Agencia de diseño web en Valencia, Carabobo. Páginas y tiendas en línea a la medida, rápidas y preparadas para Google. +25 años haciendo páginas web.' },
    h1: 'Una página que atiende, muestra y vende por ti',
    entrada: 'Somos una agencia de Valencia, Carabobo. Diseñamos páginas web a la medida para negocios de toda Venezuela, desde cero o a partir de la página que ya tienes: rápidas y pensadas para que el visitante compre, agende o te escriba.',
    cta: 'Cotizar mi página',
    resumen: 'Páginas web y tiendas en línea a la medida, rediseño de sitios existentes y mantenimiento.',
    males: { titulo: 'Lo que pasa cuando solo tienes redes', lista: [
      ['Dependes del algoritmo', 'Un día baja tu alcance y no hay a quién reclamarle. La plataforma decide quién te ve.'],
      ['Tus seguidores no son tuyos', 'Si la cuenta se bloquea o decides irte, los pierdes.'],
      ['Compites en el mismo feed', 'Al lado de tu publicación aparece la oferta de tu competencia.'],
      ['Cuesta parecer una empresa seria', 'Un cliente corporativo busca más que un perfil antes de contratar.'],
      ['No te quedan datos', 'Sin una base de clientes propia no puedes dar seguimiento ni conectar un chatbot.'],
      ['Nadie te encuentra en Google', 'Quien busca lo que vendes en tu ciudad termina en la página de otro.'],
    ] },
    incluye: { titulo: 'Qué lleva tu página', lista: [
      ['Carga rápida', 'La optimizamos para que abra en segundos, también con datos móviles.'],
      ['Diseño propio', 'Partimos de tu negocio y tu cliente, sin plantillas recicladas.'],
      ['Cada pantalla con un propósito', 'Botones y formularios que llevan a comprar, agendar o escribir.'],
      ['Preparada para Google', 'Estructura y textos para que te encuentren en tu ciudad y también en los buscadores con IA.'],
      ['Conectada con lo demás', 'Se une a tu chatbot, tu CRM y tu facturación.'],
      ['Segura y disponible', 'Alojada en una infraestructura confiable, incluso cuando recibes más visitas.'],
    ] },
    preguntas: [
      { q: 'Ya tengo Instagram o Facebook. ¿Necesito una página?', a: 'Las redes son buenas para que te conozcan, pero no reemplazan un canal de ventas propio. Una página te da control sobre tus datos, tu diseño y la forma de comprar.' },
      { q: 'Ya tengo una página y no me trae clientes. ¿Qué hacen distinto?', a: 'Empezamos con una auditoría de velocidad, experiencia y estructura. Muchas páginas tienen buen contenido, pero no guían al visitante hacia la compra. Rediseñamos sobre esa base sin perder tu posición en Google.' },
      { q: '¿Cuánto tarda?', a: 'Depende del proyecto: una página de venta toma menos que una tienda completa. En el diagnóstico te damos un cronograma antes de empezar.' },
      { q: '¿Cuánto cuesta una página web?', a: 'Se cobra por proyecto. El precio depende del tipo de página y de lo que deba hacer. El diagnóstico es gratis y sales con una propuesta concreta.' },
      { q: '¿Se conecta con WhatsApp y con un chatbot?', a: 'Sí. También hacemos automatización y chatbots, así que tu página puede trabajar junto con tu WhatsApp, tu agenda y tu CRM.' },
      { q: '¿Y si mi negocio es pequeño todavía?', a: 'Puedes empezar con una página de venta sencilla y convertirla después en una tienda completa, sin rehacer todo.' },
    ],
  },
  automatizacion: {
    meta: { titulo: 'Automatización de procesos en Valencia, Venezuela', descripcion: 'Conectamos WhatsApp, CRM, correo, inventario y facturación con la tasa del día para que nadie copie datos a mano. Diagnóstico gratis en Valencia y todo el país.' },
    h1: 'Deja de copiar datos de un lado a otro',
    entrada: 'Automatizamos procesos para empresas de Valencia y de toda Venezuela: conectamos WhatsApp, tu CRM, tu correo, tu página y tu facturación. El pedido entra una sola vez y el resto ocurre solo.',
    cta: 'Cotizar automatización',
    resumen: 'Conexión de WhatsApp, CRM, correo, inventario y facturación en bolívares con la tasa del día.',
    males: { titulo: 'Dónde se te va el tiempo', lista: [
      ['Clientes que se enfrían', 'Un mensaje sin responder a tiempo es una venta que se va con otro.'],
      ['Canales que no se hablan', 'Uno escribe por Instagram, otro por WhatsApp y otro llena el formulario. Cada uno queda en un lugar distinto.'],
      ['Cada quien con su método', 'Uno lleva los pedidos en Excel y otro en un cuaderno. Cuando algo se pierde, nadie sabe dónde.'],
      ['Errores al facturar', 'Un cero de más o de menos, escrito a mano, sale caro.'],
      ['Todo depende de una persona', 'Si falta o renuncia, el proceso se detiene.'],
      ['No ves qué está pasando', 'No sabes cuántos clientes escribieron esta semana ni en qué quedó cada uno.'],
    ] },
    incluye: { titulo: 'Qué cambia cuando está conectado', lista: [
      ['Un solo sistema', 'CRM, WhatsApp, redes, página y facturación comparten la misma información.'],
      ['Seguimiento automático', 'Cada mensaje se registra y recibe respuesta sin que alguien tenga que acordarse.'],
      ['Facturas con la tasa del día', 'El monto en bolívares se calcula solo, sin actualizar la tasa cada mañana.'],
      ['Aguanta los cortes', 'Si se va la conexión, el sistema retoma y sincroniza cuando vuelve.'],
      ['El mismo proceso siempre', 'Las reglas se cumplen igual, atienda quien atienda.'],
      ['Un panel para ti', 'Ves pedidos, citas y pendientes sin pedirle un reporte a nadie.'],
    ] },
    preguntas: [
      { q: '¿Tengo que cambiar mis herramientas actuales?', a: 'No necesariamente. Siempre que se puede, conectamos las que ya usas. Solo recomendamos cambiar una cuando no se puede integrar o te está limitando.' },
      { q: '¿Qué pasa si se cae el internet o falla una conexión?', a: 'El sistema retoma y sincroniza la información cuando la conexión vuelve, sin perder registros en el camino.' },
      { q: '¿Pueden facturar con la tasa BCV?', a: 'Sí. El sistema calcula el monto según la tasa del día, sin que nadie tenga que actualizarla a mano.' },
      { q: '¿Cuánto cuesta y cuánto tarda?', a: 'Depende de cuántas herramientas y procesos conectemos. En el diagnóstico, que es gratis, te damos el precio y el cronograma antes de empezar.' },
      { q: '¿Esto reemplaza a mi equipo?', a: 'No. Quita el trabajo repetitivo para que tu gente venda, negocie y atienda los casos difíciles.' },
      { q: '¿Sirve si cada empleado trabaja a su manera?', a: 'Sí, es de los problemas que más vemos. Definimos contigo un solo flujo y todo el equipo lo sigue, sin importar quién esté de turno.' },
    ],
  },
  chatbots: {
    meta: { titulo: 'Chatbots con IA para WhatsApp en Valencia, Venezuela', descripcion: 'Chatbots con IA para negocios de Valencia y toda Venezuela. Responden, agendan y toman pedidos en WhatsApp, Instagram y tu página. Diagnóstico gratis.' },
    h1: 'Responde a tus clientes a cualquier hora',
    entrada: 'Hacemos chatbots con IA para negocios de Valencia y de toda Venezuela, entrenados con tu catálogo, tus precios y tus políticas. Atienden en WhatsApp, Instagram y tu página, y te pasan los casos que necesitan una persona.',
    cta: 'Quiero un chatbot',
    resumen: 'Chatbots con inteligencia artificial para WhatsApp, Instagram y páginas web. El precio sale en el diagnóstico, que es gratis.',
    males: { titulo: 'Lo que cuesta no responder', lista: [
      ['Ventas que se van de noche', 'Te escriben a las 11 y, cuando respondes a las 8, ya compraron en otro lado.'],
      ['Mensajes sin leer', 'No sabes cuál es urgente, cuál es una venta y cuál es publicidad.'],
      ['Fines de semana en silencio', 'Los feriados y después de las 6 no contesta nadie.'],
      ['El precio que nunca llegó', 'Preguntan cuánto cuesta, tardas en contestar y se van.'],
      ['Pegado al teléfono', 'Respondes lo mismo todo el día en vez de hacer crecer el negocio.'],
      ['Un canal por cada lado', 'Comentarios en Instagram, mensajes en Facebook y correos que se pierden.'],
    ] },
    incluye: { titulo: 'Qué hace por ti', lista: [
      ['Responde en segundos', 'Tu cliente escribe y recibe la respuesta en el momento.'],
      ['Entiende cómo hablamos', 'No es un menú de "presiona 1". Entiende la pregunta como la escriba tu cliente.'],
      ['Agenda citas', 'Ofrece los horarios libres, reserva en tu calendario y envía el recordatorio.'],
      ['Toma pedidos', 'Calcula el total con el envío, manda el enlace de pago y confirma.'],
      ['Separa al curioso del comprador', 'Hace las preguntas correctas y te pasa los datos de quien quiere comprar.'],
      ['Sabe cuándo parar', 'Si el caso es delicado, lo pasa a tu equipo con toda la conversación.'],
    ] },
    preguntas: [
      { q: '¿Cómo aprende sobre mi negocio?', a: 'Cargamos tu catálogo, tus precios, tus políticas, tus manuales y las preguntas que más recibes. Mientras más información le das, más preciso responde.' },
      { q: '¿En qué canales funciona?', a: 'WhatsApp Business, Instagram, Facebook Messenger y tu página. Es el mismo chatbot en todos, así que responde igual en cualquiera.' },
      { q: '¿Cuánto cuesta un chatbot?', a: 'Depende de cuántos mensajes recibes, de los canales y de lo que deba hacer: responder, agendar o tomar pedidos. En el diagnóstico, que es gratis, revisamos tu caso y te damos el precio antes de empezar.' },
      { q: '¿Cuánto tarda en estar listo?', a: 'De 2 a 3 semanas en promedio, con diagnóstico, entrenamiento, integración y lanzamiento. No necesitas conocimientos técnicos.' },
      { q: '¿Qué pasa si no entiende algo?', a: 'Pide más información o pasa el caso a una persona de tu equipo, con la conversación completa.' },
      { q: '¿Reemplaza a mi equipo de atención?', a: 'No. Se encarga de las consultas repetidas para que tu equipo atienda lo que necesita criterio.' },
    ],
  },
};

export const MODALIDADES: { t: string; d: string; l: string[] }[] = [
  { t: 'Desde cero', d: 'Para tener tu primer sitio propio o dejar atrás una plantilla que no te representa.', l: ['Página de venta, corporativa o tienda', 'Diseño a la medida', 'Lista para Google desde el primer día'] },
  { t: 'Rediseño', d: 'Tu página existe, pero no convierte, carga lento o se ve vieja.', l: ['Auditoría de velocidad y Google', 'Conservamos tu posición en buscadores', 'Nueva estructura para vender'] },
  { t: 'Mantenimiento', d: 'Para que siga al día y funcionando sin que tengas que pensar en ella.', l: ['Actualizaciones y respaldos', 'Vigilancia de seguridad', 'Cambios de contenido cuando los pidas'] },
];

export const EJEMPLOS_AUTO: { t: string; reto: string; hacemos: string; cambia: string }[] = [
  { t: 'Tienda', reto: 'Pedidos por WhatsApp, Instagram y la página, con un inventario que nunca coincide.', hacemos: 'Un catálogo para todos los canales, con confirmación del pedido y descuento de inventario automáticos.', cambia: 'El equipo revisa una sola lista.' },
  { t: 'Consultorio', reto: 'Citas que se duplican, se olvidan o nadie confirma a tiempo.', hacemos: 'Agenda con horarios reales, recordatorio y seguimiento después de la cita.', cambia: 'Nadie tiene que confirmar citas una por una.' },
  { t: 'Distribuidora', reto: 'Clientes que compran cada mes, con facturas atrasadas y avisos de inventario que llegan tarde.', hacemos: 'Pedidos recurrentes programados, avisos de inventario bajo y factura automática.', cambia: 'Ventas deja de hacer trabajo administrativo.' },
];

export const CAPACIDADES: Par[] = [
  ['Atención', 'Preguntas frecuentes, estado del pedido, dudas después de la compra y reclamos para el equipo correcto.'],
  ['Ventas', 'Catálogo, cotizaciones, cálculo del total, enlace de pago y confirmación.'],
  ['Agenda', 'Reserva, recordatorio, cambio de hora y confirmación por WhatsApp.'],
  ['Clientes potenciales', 'Toma los datos, los clasifica y los entrega a ventas.'],
  ['Conexiones', 'WhatsApp Business, Instagram, Facebook, CRM, Google Calendar, pagos e inventario.'],
  ['Tu marca', 'Nombre, tono de voz y respuestas a tu manera. También en otros idiomas.'],
];
