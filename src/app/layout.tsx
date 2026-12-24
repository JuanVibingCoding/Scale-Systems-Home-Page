import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Cabecera from '@/components/Cabecera';
import Contacto from '@/components/Contacto';
import Entradas from '@/components/Entradas';
import Pie from '@/components/Pie';
import { PedidoProvider } from '@/components/Pedido';
import { SERVICIO } from '@/content/servicios';
import { CORREO, GA_ID, NOMBRE, REDES, SERVICIOS, SITE_URL, TEL_E164, jsonLd } from '@/lib/sitio';

const figtree = Figtree({ subsets: ['latin'], display: 'swap', variable: '--font-figtree' });

const TITULO = 'Diseño web, automatización y chatbots con IA en Venezuela | Scale Systems';
const DESCRIPCION = 'Hacemos páginas web, automatizaciones y chatbots con IA para negocios de Venezuela. Cuéntanos qué te frena y te decimos por dónde empezar. Diagnóstico gratis.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITULO, template: '%s | Scale Systems' },
  description: DESCRIPCION,
  applicationName: NOMBRE,
  openGraph: {
    type: 'website', locale: 'es_VE', siteName: NOMBRE, title: TITULO, description: DESCRIPCION, url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Scale Systems: páginas web, automatización y chatbots con IA' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#10131f' };

const NEGOCIO = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'], '@id': `${SITE_URL}/#negocio`, name: NOMBRE, url: SITE_URL,
      logo: `${SITE_URL}/logos/scale-systems-icono.png`, image: `${SITE_URL}/og.png`, description: DESCRIPCION,
      email: CORREO, telephone: TEL_E164,
      address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressRegion: 'Carabobo', addressCountry: 'VE' },
      areaServed: { '@type': 'Country', name: 'Venezuela' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CORREO, telephone: TEL_E164, availableLanguage: 'es', areaServed: 'VE' },
      ...(REDES.length && { sameAs: REDES.map((r) => r.url) }),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios', itemListElement: SERVICIOS.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nombre, description: SERVICIO[s.id].resumen, url: `${SITE_URL}/servicio/${s.id}` } })) },
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#web`, name: NOMBRE, url: SITE_URL, inLanguage: 'es-VE', publisher: { '@id': `${SITE_URL}/#negocio` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-VE" className={figtree.variable} suppressHydrationWarning>
      <body>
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
      </body>
    </html>
  );
}
