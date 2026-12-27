import Script from 'next/script';
import Cabecera from '@/components/Cabecera';
import Contacto from '@/components/Contacto';
import Entradas from '@/components/Entradas';
import Pie from '@/components/Pie';
import { PedidoProvider } from '@/components/Pedido';
import { SERVICIO } from '@/content/servicios';
import { CORREO, DESCRIPCION, GA_ID, NOMBRE, REDES, SERVICIOS, SITE_URL, TEL_E164, jsonLd } from '@/lib/sitio';

const NEGOCIO = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'], '@id': `${SITE_URL}/#negocio`, name: NOMBRE, url: SITE_URL,
      logo: `${SITE_URL}/logos/scale-systems-icono.png`, image: `${SITE_URL}/og.png`, description: DESCRIPCION,
      email: CORREO, telephone: TEL_E164,
      address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressRegion: 'Carabobo', addressCountry: 'VE' },
      areaServed: [{ '@type': 'City', name: 'Valencia', containedInPlace: { '@type': 'State', name: 'Carabobo' } }, { '@type': 'Country', name: 'Venezuela' }],
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CORREO, telephone: TEL_E164, availableLanguage: 'es', areaServed: 'VE' },
      ...(REDES.length && { sameAs: REDES.map((r) => r.url) }),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios', itemListElement: SERVICIOS.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nombre, description: SERVICIO[s.id].resumen, url: `${SITE_URL}/servicio/${s.id}` } })) },
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#web`, name: NOMBRE, url: SITE_URL, inLanguage: 'es-VE', publisher: { '@id': `${SITE_URL}/#negocio` } },
  ],
};

/** Todo lo que rodea a las páginas públicas. El CRM no lo usa: no lleva menú, asistente ni Google Analytics. */
export default function Web({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* Aplica el tema guardado antes de pintar, para que no parpadee. */}
      <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('tema')==='claro')document.documentElement.dataset.tema='claro'}catch(e){}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(NEGOCIO)} />
      <PedidoProvider>
        <Cabecera />
        <main>{children}</main>
        <Contacto />
        <Pie />
        <Entradas />
      </PedidoProvider>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
