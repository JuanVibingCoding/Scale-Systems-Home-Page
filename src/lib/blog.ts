import fs from 'fs';
import path from 'path';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  thumbnail?: string;
  featuredImage?: string;
  ogImage?: string;
  readingTime: string;
  relatedService?: string;
  content: string;
}

interface Frontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  thumbnail?: string;
  featuredImage?: string;
  ogImage?: string;
  relatedService?: string;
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

/** Los diagramas de los artículos se dibujaron con la paleta anterior; aquí pasan a la actual. */
const COLORES: [RegExp, string][] = [
  [/#171810/gi, '#10131f'], [/#1f2017/gi, '#1a1f32'], [/#2a2c(1f|24)/gi, '#2b3352'], [/#a1a1aa/gi, '#bcc5d8'], [/#63635d/gi, '#a3aec4'],
];
const recolorea = (texto: string) => COLORES.reduce((t, [de, a]) => t.replace(de, a), texto);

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
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      thumbnail: fm.thumbnail,
      featuredImage: fm.featuredImage,
      ogImage: fm.ogImage,
      readingTime: fm.readingTime || '',
      relatedService: fm.relatedService || undefined,
      content: recolorea(content),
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
