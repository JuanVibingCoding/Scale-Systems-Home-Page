import Link from 'next/link';

const ruta = (p: number) => (p === 1 ? '/blog' : `/blog/page/${p}`);

export function Pagination({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null;
  return (
    <nav aria-label="Páginas del blog" className="pags">
      {current > 1 && <Link href={ruta(current - 1)} rel="prev">Anterior</Link>}
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => <Link key={p} href={ruta(p)} aria-label={`Página ${p}`} aria-current={p === current ? 'page' : undefined}>{p}</Link>)}
      {current < total && <Link href={ruta(current + 1)} rel="next">Siguiente</Link>}
    </nav>
  );
}
