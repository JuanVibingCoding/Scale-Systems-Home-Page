import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import type { Metadata } from 'next';
import BlogCard from '@/components/blog/BlogCard';
import { Pedir } from '@/components/Pedido';
import { fecha, getAllPosts, getPostBySlug } from '@/lib/blog';
import { SERVICIO } from '@/content/servicios';
import { NOMBRE, SERVICIOS, SITE_URL, jsonLd } from '@/lib/sitio';

const componentes: Components = {
  // La página ya tiene su h1: el del texto pasa a h2.
  h1: ({ node: _n, ...p }) => <h2 {...p} />,
  a: ({ node: _n, href, ...p }) => {
    const fuera = href?.startsWith('http') && !href.startsWith(SITE_URL);
    return <a href={href} {...(fuera && { target: '_blank', rel: 'noopener noreferrer' })} {...p} />;
  },
  table: ({ node: _n, ...p }) => <div className="rueda"><table {...p} /></div>,
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', locale: 'es_VE', siteName: NOMBRE, title: post.title, description: post.description, url: `/blog/${post.slug}`, publishedTime: post.date, modifiedTime: post.updated, tags: post.tags, images: [post.ogImage || post.featuredImage || '/og.png'] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const k = SERVICIOS.findIndex((s) => s.id === post.relatedService);
  const servicio = SERVICIOS[k];
  const otras = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, n: (p.relatedService && p.relatedService === post.relatedService ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 3);

  const url = `${SITE_URL}/blog/${post.slug}`;
  const datos = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [['Inicio', SITE_URL], ['Blog', `${SITE_URL}/blog`], [post.title, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
      { '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, dateModified: post.updated, inLanguage: 'es-VE', mainEntityOfPage: url, image: post.featuredImage ? new URL(post.featuredImage, SITE_URL).href : `${SITE_URL}/og.png`, author: { '@id': `${SITE_URL}/#negocio` }, publisher: { '@id': `${SITE_URL}/#negocio` } },
      ...(post.preguntas.length ? [{ '@type': 'FAQPage', mainEntity: post.preguntas.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datos)} />
      <header className="sec tono-a tope">
        <div className="w entra" style={{ maxWidth: 900 }}>
          <nav className="miga" aria-label="Ruta"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link></nav>
          <h1 className="ap" style={{ fontSize: 'clamp(36px, 4.6vw, 60px)' }}>{post.title}</h1>
          <p className="entrada t2 ap" style={{ marginBottom: 18 }}>{post.description}</p>
          <p className="t2 ap" style={{ fontSize: 16 }}><time dateTime={post.date}>{fecha(post.date)}</time>{post.updated !== post.date && <>. Actualizado el <time dateTime={post.updated}>{fecha(post.updated)}</time></>}. {post.readingTime}</p>
          {post.featuredImage && (
            <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: 32, overflow: 'hidden', marginTop: 34, background: 'var(--f2)' }}>
              <Image src={post.featuredImage} alt="" fill priority style={{ objectFit: 'cover' }} sizes="(max-width: 940px) 100vw, 900px" />
            </div>
          )}
        </div>
      </header>

      <div className="sec tono-b">
        {post.respuesta && <p className="corta"><strong>En pocas palabras.</strong> {post.respuesta}</p>}
        <div className="art"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSlug]} components={componentes}>{post.content}</ReactMarkdown></div>
        {servicio && (
          <aside className={`tl fijo ${servicio.color}`} style={{ width: 'min(740px, 100% - 40px)', margin: '64px auto 0' }} aria-label="Servicio relacionado">
            <h2 style={{ fontSize: 34 }}>{servicio.nombre}</h2>
            <p style={{ margin: '12px 0 22px' }}>{SERVICIO[servicio.id].resumen}</p>
            <div className="fila-bt"><Pedir serv={k} className="bt ng">Pedir diagnóstico</Pedir><Link className="mas" style={{ minHeight: 54, padding: '0 10px' }} href={`/servicio/${servicio.id}`}>Ver el servicio</Link></div>
          </aside>
        )}
      </div>

      <aside className="sec tono-a" aria-label="Más artículos">
        <div className="w"><h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}>Sigue leyendo</h2><div className="notas">{otras.map(({ p }) => <BlogCard key={p.slug} post={p} nivel={3} />)}</div></div>
      </aside>
    </article>
  );
}
