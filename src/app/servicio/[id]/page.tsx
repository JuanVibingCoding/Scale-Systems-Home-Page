import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PaginaServicio from '@/components/PaginaServicio';
import { getAllPosts } from '@/lib/blog';
import { SERVICIO } from '@/content/servicios';
import { NOMBRE, PLANES, SERVICIOS, SITE_URL, jsonLd } from '@/lib/sitio';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = SERVICIO[id];
  if (!s) return {};
  const { titulo, descripcion } = s.meta;
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: `/servicio/${id}` },
    openGraph: { type: 'website', locale: 'es_VE', siteName: NOMBRE, title: titulo, description: descripcion, url: `/servicio/${id}`, images: ['/og.png'] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const s = SERVICIO[id];
  const base = SERVICIOS.find((x) => x.id === id);
  if (!s || !base) notFound();

  // Primero los artículos del servicio; si faltan, se completa con los más recientes.
  const posts = getAllPosts();
  const notas = [...posts.filter((p) => p.relatedService === id), ...posts.filter((p) => p.relatedService !== id)].slice(0, 3);
  const url = `${SITE_URL}/servicio/${id}`;
  const datos = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: base.nombre, item: url },
      ] },
      {
        '@type': 'Service', '@id': `${url}#servicio`, name: s.meta.titulo, serviceType: base.nombre, description: s.meta.descripcion, url,
        provider: { '@id': `${SITE_URL}/#negocio` }, areaServed: { '@type': 'Country', name: 'Venezuela' },
        ...(id === 'chatbots' && { offers: PLANES.filter((p) => p.usd).map((p) => ({ '@type': 'Offer', name: `Plan ${p.nombre}`, price: p.usd, priceCurrency: 'USD', description: `${p.lista.join(', ')}. Precio mensual.`, url: `${url}#planes` })) }),
      },
      { '@type': 'FAQPage', mainEntity: s.preguntas.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(datos)} />
      <PaginaServicio id={id} notas={notas} />
    </>
  );
}
