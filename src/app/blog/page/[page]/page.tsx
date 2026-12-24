import type { Metadata } from 'next';
import Indice from '@/components/blog/Indice';
import { getTotalPages } from '@/lib/blog';

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, getTotalPages() - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog de IA y automatización, página ${page}`,
    description: `Página ${page} del blog de Scale Systems: guías sobre páginas web, automatización e IA para negocios de Venezuela.`,
    alternates: { canonical: `/blog/page/${page}` },
  };
}

export default async function BlogPagePage({ params }: Props) {
  return <Indice pagina={Number((await params).page)} />;
}
