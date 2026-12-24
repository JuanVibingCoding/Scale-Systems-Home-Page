import Pal from '../Pal';
import BlogCard from './BlogCard';
import { Pagination } from './Pagination';
import { getPostsPage } from '@/lib/blog';
import { SITE_URL, jsonLd } from '@/lib/sitio';

/** Portada del blog y sus páginas siguientes. */
export default function Indice({ pagina }: { pagina: number }) {
  const { posts, totalPages } = getPostsPage(pagina);
  const ruta = [['Inicio', SITE_URL], ['Blog', `${SITE_URL}/blog`], ...(pagina > 1 ? [[`Página ${pagina}`, `${SITE_URL}/blog/page/${pagina}`]] : [])];
  return (
    <section className="sec tono-a tope">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: ruta.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) })} />
      <div className="w">
        <div className="entra">
          <h1><Pal>Ideas para vender y trabajar mejor</Pal></h1>
          <p className="entrada t2 ap" style={{ marginBottom: 0 }}>Guías sobre páginas web, automatización e inteligencia artificial para negocios de Venezuela.{pagina > 1 && ` Página ${pagina} de ${totalPages}.`}</p>
        </div>
        <div className="notas">{posts.map((p, i) => <BlogCard key={p.slug} post={p} pronto={i < 3} />)}</div>
        <Pagination current={pagina} total={totalPages} />
      </div>
    </section>
  );
}
