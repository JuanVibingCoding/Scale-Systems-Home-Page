import fs from 'fs';
import path from 'path';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Última revisión del texto. Si no está, vale la fecha de publicación. */
  updated: string;
  tags: string[];
  thumbnail?: string;
  featuredImage?: string;
  ogImage?: string;
  readingTime: string;
  relatedService?: string;
  /** Respuesta corta que abre el artículo: la que Google y los asistentes pueden citar. */
  respuesta?: string;
  /** Sale sola de la sección «## Preguntas frecuentes» del texto. */
  preguntas: { q: string; a: string }[];
  content: string;
}

interface Frontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  thumbnail?: string;
  featuredImage?: string;
  ogImage?: string;
  relatedService?: string;
  respuesta?: string;
}

function parseFrontmatter(raw: string): { frontmatter: Record<string, unknown>; content: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { frontmatter: {}, content: raw };

  const frontmatter: Record<string, unknown> = {};
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value: unknown = line.slice(colonIdx + 1).trim();

    if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
    } else if (typeof value === 'string' && value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }

    frontmatter[key] = value;
  }

  return { frontmatter, content: match[2].trim() };
}

/** Minutos de lectura según el largo real del texto (200 palabras por minuto). */
function lectura(texto: string) {
  const palabras = texto.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((p) => /[\p{L}\d]/u.test(p)).length;
  return `${Math.max(1, Math.round(palabras / 200))} min de lectura`;
}

/** Cada «### pregunta» de la sección de preguntas frecuentes, con su respuesta sin formato. */
function preguntas(texto: string) {
  const seccion = texto.split(/^## Preguntas frecuentes$/m)[1]?.split(/^(?:## |---$)/m)[0] ?? '';
  return seccion.split(/^### /m).slice(1).map((bloque) => {
    const [q, ...resto] = bloque.trim().split('\n');
    return { q, a: resto.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim() };
  });
}

export function fecha(iso: string) {
  return new Date(iso).toLocaleDateString('es-VE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

let cache: BlogPost[] | undefined;

function readAllPosts(): BlogPost[] {
  // En desarrollo se relee siempre para ver los cambios al guardar.
  if (cache && process.env.NODE_ENV === 'production') return cache;
  return (cache = leeArticulos());
}

function leeArticulos(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md'));
  const posts: BlogPost[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf-8');
    const slug = file.replace(/\.md$/, '');
    const { frontmatter, content } = parseFrontmatter(raw);
    const fm = frontmatter as unknown as Frontmatter;

    posts.push({
      slug,
      title: fm.title || slug,
      description: fm.description || '',
      date: fm.date || '',
      updated: fm.updated || fm.date || '',
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      thumbnail: fm.thumbnail,
      featuredImage: fm.featuredImage,
      ogImage: fm.ogImage,
      readingTime: lectura(content),
      relatedService: fm.relatedService || undefined,
      respuesta: fm.respuesta,
      preguntas: preguntas(content),
      content,
    });
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPosts(): BlogPost[] {
  return readAllPosts();
}

export const POSTS_PER_PAGE = 9;

export function getPostsPage(page: number): { posts: BlogPost[]; totalPages: number } {
  const all = readAllPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  const posts = all.slice(start, start + POSTS_PER_PAGE);
  return { posts, totalPages };
}

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(readAllPosts().length / POSTS_PER_PAGE));
}

export function getPostBySlug(slug: string): BlogPost | null {
  return readAllPosts().find(p => p.slug === slug) ?? null;
}
