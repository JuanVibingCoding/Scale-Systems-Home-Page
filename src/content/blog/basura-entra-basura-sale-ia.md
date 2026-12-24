---
title: "Cómo escribir un buen prompt: guía con ejemplos para negocios"
description: "Aprende a escribir un buen prompt con rol, contexto, tarea y restricciones, y a ordenar tus datos para que la IA te dé respuestas que sirvan."
respuesta: "Un buen prompt tiene cuatro partes: rol, contexto, tarea y restricciones. Dile a la IA quién debe ser, explícale la situación, pide algo concreto y ponle límites. Y antes, ordena tus datos: si entra basura, sale basura."
date: "2026-07-11"
updated: "2026-12-24"
tags: ["Inteligencia Artificial", "Prompts", "Calidad de Datos", "Venezuela", "Pymes"]
thumbnail: "/blog/basura-entra-basura-sale-ia-800.webp"
featuredImage: "/blog/basura-entra-basura-sale-ia-1200.webp"
ogImage: "/blog/basura-entra-basura-sale-ia-og.webp"
relatedService: "automatizacion"
---

¿Le has pedido a una IA como Gemini que te analice un reporte de ventas o te redacte un correo para un cliente, y te ha devuelto un "arroz con mango" indescifrable? No te sientas mal: no es que la Inteligencia Artificial sea inútil o que no sirva para tu negocio en Venezuela. El problema real suele ser más simple: le estás dando ingredientes de mala calidad y esperando que te cocine un plato gourmet.

En el mundo de la tecnología existe una regla de oro tan vieja como las computadoras: **"Garbage In, Garbage Out"** (o GIGO, por sus siglas en inglés). En criollo venezolano, esto significa sencillamente: **"Si metes basura, sale basura"**. 

Cada vez más empresas venezolanas usan IA. Según la [encuesta UCAB-Mercer 2025](https://elucabista.com/2025/05/29/encuesta-ucab-mercer-2025-avanza-el-uso-de-la-inteligencia-artificial-en-gestion-del-talento-humano-en-venezuela/), el 48% de las empresas consultadas ya la aplica en la gestión de su personal. Pero hay un cuello de botella: queremos que la IA haga milagros mientras la alimentamos con Excels desordenados, reportes de WhatsApp sin estructura y prompts (las instrucciones que le damos) escritos a la carrera.

Si quieres que la IA trabaje para ti y te ahorre horas de trabajo en lugar de darte más dolores de cabeza, tienes que aprender a dominar dos cosas: la **calidad de tus datos** y la **ingeniería de prompts**. No necesitas ser ingeniero para lograrlo. Aquí te lo explicamos paso a paso.

---

## El principio GIGO: ¿Por qué la IA no lee tu mente?

La Inteligencia Artificial no es mágica ni tiene intuición humana. Los modelos de lenguaje son, en esencia, supercalculadoras de palabras. Predicen qué texto tiene más sentido colocar después de otro basándose en la información que tú les das. 

Si la información de entrada es confusa, incompleta o contradictoria, el resultado será idéntico: una respuesta que alucina, inventa datos o simplemente no te sirve de nada. 

<div class="g-vs"><div><p>Entra basura</p><ul><li>Datos sucios o imprecisos</li><li>Un prompt vago: "hazme esto"</li><li><b>Sale:</b> una respuesta que no te sirve</li></ul></div><div><p>Entra calidad</p><ul><li>Datos ordenados y limpios</li><li>Un prompt bien estructurado</li><li><b>Sale:</b> un resultado listo para usar</li></ul></div></div>

No hay forma de que una IA produzca oro a partir de basura. La calidad de lo que obtienes está directamente limitada por la calidad de lo que le das. En una [encuesta de la consultora Gartner](https://www.gartner.com/smarterwithgartner/how-to-stop-data-quality-undermining-your-business) de 2017, las empresas consultadas calculaban que la mala calidad de sus datos les costaba en promedio 15 millones de dólares al año. Son empresas grandes, pero el problema es el mismo en cualquier tamaño. En Venezuela, donde cada centavo cuenta, una mala respuesta de la IA por culpa de datos sucios puede traducirse en perder un cliente valioso o tomar una mala decisión de inventario.

---

## 1. Calidad de datos: Ordena tu casa antes de invitar a la IA

Antes de abrir un asistente o contratar un sistema personalizado de IA, tienes que ver qué le vas a meter. Si tu base de datos de clientes, tu inventario o tus notas de ventas son un completo desorden, la IA no los va a ordenar mágicamente por ti.

Aquí tienes tres pasos sencillos para limpiar tus datos antes de pasárselos a cualquier IA:

- **Estandariza los formatos:** Si en tu Excel de ventas tienes "Dólares", "USD", "$", "dlrs" y "verdes" para referirte a la misma moneda, la IA se va a confundir. Unifica los nombres. Usa una sola etiqueta para cada cosa.
- **Elimina lo innecesario:** No le subas un archivo de 50 columnas si solo necesitas analizar el total de ventas y la fecha. Entre menos ruido tenga la información, más rápido, barato y preciso será el análisis. En nuestra guía sobre [cómo implementar IA sin arruinarte pagando tokens](/blog/como-implementar-ia-sin-arruinarte-pagando-tokens) explicamos cómo el exceso de datos innecesarios infla tu factura mensual.
- **Define las reglas claras:** Si vas a analizar los datos de atención al cliente de tu WhatsApp Business, asegúrate de separar claramente quién habla (Cliente vs. Vendedor). Si todo está pegado en un solo bloque de texto sin formato, la IA no sabrá quién dijo qué.

Si no sabes por dónde empezar a organizar los datos de tu empresa, te recomendamos leer nuestra guía práctica sobre [la adopción de IA en la empresa venezolana: por dónde empezar](/blog/la-adopcion-de-ia-en-la-empresa-venezolana-por-donde-empezar).

---

## 2. Cómo escribir un buen prompt: los 4 ingredientes

Mucha gente cree que "ingeniería de prompts" es una carrera científica supercompleja. La realidad es mucho más sencilla: **es el arte de darle instrucciones claras a la computadora**. 

Piensa en la IA como en un pasante universitario increíblemente rápido, que ha leído millones de libros, pero que **no tiene contexto de tu negocio** y no te conoce. Si a ese pasante le dices "redáctame un correo para un cliente que se quejó", el pasante hará lo que pueda, pero probablemente no usará el tono que a ti te gusta, ni sabrá qué responder sobre el reembolso.

Un buen prompt suele tener cuatro ingredientes. Si quieres profundizar, Google publica su propia [guía para escribir prompts](https://ai.google.dev/gemini-api/docs/prompting-strategies):

1. **Rol (Quién es la IA):** Dile qué papel debe adoptar. *("Actúa como el encargado de atención al cliente de una tienda de repuestos en Caracas")*.
2. **Contexto (La situación):** Explícale el panorama general. *("Un cliente nos escribió molesto porque su pedido se retrasó debido a los cortes de luz de ayer, lo que impidió que el motorizado saliera a tiempo")*.
3. **Tarea (Qué tiene que hacer):** La instrucción clara y directa. *("Redacta un mensaje de WhatsApp pidiéndole disculpas, ofreciéndole delivery gratis en su próxima compra como compensación, y explicándole que su paquete ya va en camino")*.
4. **Restricciones (Qué NO debe hacer):** Ponle límites. *("Usa un tono empático, educado y cercano, pero profesional. No uses modismos extremadamente informales, mantén el mensaje corto (máximo 3 párrafos) y asegúrate de mencionar que entendemos su molestia")*.

---

## Ejemplo de prompt: antes y después

Vamos a ver un ejemplo de cómo cambia el resultado de la IA cuando pasamos de un prompt "basura" a un prompt de "calidad".

### ❌ El prompt basura

> "mira redactame una respuesta ahí para un cliente que está molesto porque no le llegó el pedido por culpa de la luz"

**¿Qué hace la IA con esto?** 
Como no tiene detalles, inventará cosas. Puede redactar un correo larguísimo y súper formal que no pega con el estilo de tu negocio, o puede sugerir soluciones que tú no puedes cumplir (como un reembolso completo inmediato que no has aprobado). Además, escribirá de forma genérica.

### ✅ El prompt de calidad

> "Actúa como un agente de soporte de nuestra tienda en Instagram en Venezuela. 
> 
> **Contexto:** El cliente Carlos Pérez compró una franela deportiva. Su pedido debía entregarse hoy, pero por la fluctuación eléctrica de la tarde el sistema de facturación se cayó y no pudimos procesar el despacho. El pedido saldrá mañana a primera hora.
> 
> **Tarea:** Escribe un mensaje de WhatsApp directo y empático para Carlos.
> 
> **Pautas de estilo:** 
> - Sé sincero sobre el problema de la luz (los venezolanos entendemos perfectamente esta situación).
> - Dale la seguridad de que su pedido está listo y sale mañana a las 8:00 AM.
> - Usa un tono amigable, de tú, respetuoso.
> - Manténlo en menos de 150 palabras."

**¿El resultado?** 
Un mensaje honesto y directo, que Carlos entiende porque conecta con su día a día. Léelo antes de enviarlo, corrige lo que haga falta y listo.

## Preguntas frecuentes

### ¿Qué es un prompt?

Es la instrucción que le escribes a una inteligencia artificial. Mientras más clara y completa sea, más útil es la respuesta.

### ¿Por qué la IA inventa datos?

Porque predice el texto más probable y no comprueba si es cierto. Se reduce dándole la información correcta y pidiéndole que diga cuando no sabe algo. Aun así, revisa siempre cifras, fechas y nombres.

### ¿Sirve el mismo prompt para cualquier IA?

Sí, en general. La estructura de rol, contexto, tarea y restricciones funciona en los asistentes más conocidos, aunque el resultado cambie un poco.

---

## Conclusión: El secreto está en tus manos

La Inteligencia Artificial no viene a reemplazar tu criterio de negocio, viene a potenciarlo. Pero para que rinda al máximo, tú debes asumir el rol de director de orquesta. No le temas a la tecnología, solo aprópiate de ella organizando tus procesos internos.

Recuerda estos tres puntos clave:
- **La IA no adivina:** Si le das datos desordenados y prompts vagos, vas a perder tiempo y dinero arreglando sus errores.
- **Limpia antes de usar:** Organiza tu información clave (clientes, productos, plantillas de respuesta) antes de conectarla con cualquier herramienta de automatización.
- **Sé específico:** Dedica dos minutos extras a estructurar tus prompts con Rol, Contexto, Tarea y Restricciones. Te ahorrarás correcciones después.

En **Scale Systems** nos especializamos en hacer que la IA trabaje para ti sin complicaciones. Te ayudamos a [automatizar tus procesos](/servicio/automatizacion) y a crear [chatbots](/servicio/chatbots) que hablen como tu negocio y entiendan de verdad a tus clientes venezolanos.

¿Quieres dejar de pelear con la IA? [Escríbenos a través de nuestro formulario de contacto](/#contacto) y conversemos sobre cómo podemos automatizar los procesos de tu negocio de forma inteligente y sin dolores de cabeza.
