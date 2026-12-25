/**
 * Página "Nosotros".
 * Lo que esté vacío ('') se ve como un espacio punteado con su pista. Al llenarlo, el espacio desaparece.
 * Las fotos van en /public/nosotros, verticales (3:4), por ejemplo '/nosotros/padre.webp'.
 * Mientras LISTA sea false, la página solo existe en las vistas previas: en producción da 404.
 */
export const LISTA = false;

/** Decide si la página y sus enlaces se muestran en este despliegue. */
export const NOSOTROS_VISIBLE = LISTA || process.env.VERCEL_ENV !== 'production';

export const PERSONAS = [
  { nombre: '', pistaNombre: 'Nombre de tu padre', cargo: 'Cofundador y director de desarrollo web', pistaCargo: 'Su cargo', foto: '', color: 'c1', texto: 'Experto en diseño y desarrollo web, con más de 25 años de experiencia.' },
  { nombre: '', pistaNombre: 'Tu nombre', cargo: 'Cofundador y director de inteligencia artificial', pistaCargo: 'Tu cargo', foto: '', color: 'c2', texto: 'Experto en chatbots y desarrollo con inteligencia artificial.' },
];

/** Años de lanzamiento públicos. El primero sale de los "más de 25 años" contados desde 2026. */
export const CAMINO: { ano: string; t: string; d: string; nuestro?: boolean }[] = [
  { ano: '2001', t: 'Ya hacíamos páginas', d: 'La primera generación ya trabajaba en esto.', nuestro: true },
  { ano: '2004', t: 'Nace Facebook', d: 'Los negocios empiezan a mudarse a las redes.' },
  { ano: '2009', t: 'Nace WhatsApp', d: 'Con los años, el cliente pasa a escribir por ahí.' },
  { ano: '2010', t: 'Nace Instagram', d: 'La vitrina cabe en un teléfono.' },
  { ano: '2022', t: 'Sale ChatGPT', d: 'La inteligencia artificial llega a todo el mundo.' },
  { ano: 'Hoy', t: 'Lo hacemos juntos', d: 'Páginas, automatización y chatbots en un mismo equipo.', nuestro: true },
];

export const HISTORIA = {
  parrafos: [
    { texto: '', pista: 'Cómo empezó tu padre: su primera página, para quién fue y qué hacía antes. Dos o tres frases.' },
    { texto: '', pista: 'Cómo empezaste tú y en qué momento decidieron trabajar juntos. Dos o tres frases.' },
  ],
  frase: { texto: '', pista: 'Una frase real de tu padre o tuya, dicha con sus palabras.', autor: '', pistaAutor: 'Quién la dijo' },
};

export const COMPROMISOS: [string, string][] = [
  ['Primero vemos si hace falta', 'El diagnóstico es gratis. Revisamos qué te frena y sales con una propuesta concreta.'],
  ['Sin sorpresas', 'Sabes el precio y el cronograma antes de empezar.'],
  ['Lo apruebas tú', 'En diseño web ves un prototipo antes de que escribamos código.'],
  ['No botamos lo que sirve', 'Conectamos las herramientas que ya usas. Solo recomendamos cambiar una cuando no se puede integrar.'],
];
