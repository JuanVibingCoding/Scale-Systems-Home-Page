import type { Metadata } from 'next';
import Indice from '@/components/blog/Indice';

const title = 'Blog de IA y automatización para empresas en Venezuela';
const description = 'Guías y casos de uso sobre páginas web, automatización, chatbots e inteligencia artificial para negocios de Venezuela.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'Scale Systems', title, description, url: '/blog', images: ['/og.png'] },
};

export default function BlogIndexPage() {
  return <Indice pagina={1} />;
}
