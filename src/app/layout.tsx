import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import './globals.css';
import { DESCRIPCION, NOMBRE, SITE_URL } from '@/lib/sitio';

const figtree = Figtree({ subsets: ['latin'], display: 'swap', variable: '--font-figtree' });

const TITULO = 'Diseño web, automatización y chatbots en Valencia, Venezuela | Scale Systems';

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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-VE" className={figtree.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
