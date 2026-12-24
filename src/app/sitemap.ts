import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { SERVICIOS, SITE_URL } from '@/lib/sitio';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    ...SERVICIOS.map((s) => ({ url: `${SITE_URL}/servicio/${s.id}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: `${SITE_URL}/blog`, lastModified: posts[0] && new Date(posts[0].date), changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
