/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Pal from '@/components/Pal';
import { Pedir } from '@/components/Pedido';
import { FORMAS } from '@/components/formas';
import Trabajo from '@/components/inicio/Trabajo';
import { CAMINO, COMPROMISOS, HISTORIA, LISTA, NOSOTROS_VISIBLE, PERSONAS } from '@/content/nosotros';
import { NOMBRE, SITE_URL, jsonLd, whatsapp } from '@/lib/sitio';

const TITULO = 'Nosotros: agencia familiar de diseño web en Valencia, Venezuela';
const DESCRIPCION = 'Scale Systems es una agencia familiar de Valencia, Venezuela. Dos generaciones y más de 25 años haciendo páginas web, ahora también automatización y chatbots con IA.';

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: '/nosotros' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: NOMBRE, title: TITULO, description: DESCRIPCION, url: '/nosotros', images: ['/og.png'] },
  ...(!LISTA && { robots: { index: false, follow: false } }),
};

const DATOS = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Nosotros', item: `${SITE_URL}/nosotros` },
    ] },
    { '@type': 'AboutPage', name: TITULO, description: DESCRIPCION, url: `${SITE_URL}/nosotros`, inLanguage: 'es-VE', mainEntity: { '@id': `${SITE_URL}/#negocio` } },
    ...PERSONAS.filter((p) => p.nombre).map((p) => ({
      '@type': 'Person', name: p.nombre, description: p.texto, worksFor: { '@id': `${SITE_URL}/#negocio` },
      ...(p.cargo && { jobTitle: p.cargo }), ...(p.foto && { image: `${SITE_URL}${p.foto}` }),
    })),
  ],
};

const n = (i: number) => ({ '--n': i }) as React.CSSProperties;

/** Muestra el texto o, si está vacío, el espacio punteado con su pista. */
function Dato({ texto, pista }: { texto: string; pista: string }) {
  return texto ? <>{texto}</> : <span className="hueco">{pista}</span>;
}

export default function NosotrosPage() {
  if (!NOSOTROS_VISIBLE) notFound();
  const { parrafos, frase } = HISTORIA;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(DATOS)} />
      <section className="sec tono-a tope">
        <div className="w dos entra nos">
          <div>
            <nav className="miga ap" aria-label="Ruta"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><span aria-current="page">Nosotros</span></nav>
            <h1><Pal>Dos generaciones haciendo páginas web</Pal></h1>
            <p className="entrada t2 ap" style={n(3)}>Scale Systems es una agencia familiar de Valencia, Venezuela. Unimos más de 25 años haciendo páginas web con lo que hoy permite la inteligencia artificial.</p>
            <div className="fila-bt ap" style={n(4)}>
              <Pedir serv={-1}>Pedir diagnóstico</Pedir>
              <a className="bt sv" href={whatsapp('Hola, quiero hablar con ustedes.')}>Escribir por WhatsApp</a>
            </div>
          </div>
          <div className="duo">
            {PERSONAS.map((p, i) => (
              <figure key={i} className={`ap fijo ${p.color}`} style={n(4 + i)}>
                <div className="ret">
                  {p.foto
                    ? <img src={p.foto} alt={`Retrato de ${p.nombre}`} width={900} height={1200} />
                    : (
                      <>
                        <svg className="fm" viewBox="-100 -100 200 200" aria-hidden="true">
                          <path className="c" d={FORMAS[i ? 3 : 0][0]} fill={i ? '#10131f' : '#c3dcff'} />
                          <path d="M0-46a24 24 0 1 0 0 48a24 24 0 1 0 0-48ZM-44 52a44 38 0 0 1 88 0" fill={i ? '#e2f56e' : '#2f49f5'} />
                        </svg>
                        <span className="hueco">Foto</span>
                      </>
                    )}
                </div>
                <figcaption>
                  <b><Dato texto={p.nombre} pista={p.pistaNombre} /></b>
                  <span><Dato texto={p.cargo} pista={p.pistaCargo} /></span>
                  <p>{p.texto}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tono-b">
        <div className="w" data-ver>
          <h2><Pal corte="WhatsApp.">Empezamos antes que WhatsApp. Y seguimos aprendiendo.</Pal></h2>
          <ol className="camino">
            {CAMINO.map((c, i) => (
              <li key={c.ano} className={`ap ${c.nuestro ? 'nuestro' : ''}`} style={n(i)}>
                <b>{c.ano}</b>
                <div><h3>{c.t}</h3><p className="t2">{c.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec tono-a">
        <div className="w dos historia" data-ver>
          <div>
            <h2><Pal>Cómo terminamos trabajando juntos</Pal></h2>
            {parrafos.map((p, i) => <p key={i} className="ap parrafo" style={n(i + 1)}><Dato {...p} /></p>)}
          </div>
          <blockquote className="tl ap fijo c3" style={n(2)}>
            <p><Dato {...frase} /></p>
            <footer><Dato texto={frase.autor} pista={frase.pistaAutor} /></footer>
          </blockquote>
        </div>
      </section>

      <Trabajo />

      <section className="sec tono-a">
        <div className="w" data-ver>
          <h2><Pal>Lo que puedes esperar de nosotros</Pal></h2>
          <div className="bento">
            {COMPROMISOS.map(([t, d], i) => <div key={t} className={`ap fijo ${['larga c1', 'c2', 'osc-t', 'larga c3'][i]}`} style={n(i % 2)}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
