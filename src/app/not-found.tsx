import type { Metadata } from 'next';
import Link from 'next/link';
import Web from '@/components/Web';

export const metadata: Metadata = { title: 'Página no encontrada', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Web>
      <section className="sec tono-a tope">
        <div className="w entra" style={{ minHeight: '46vh', display: 'grid', alignContent: 'center', justifyItems: 'start', gap: 22 }}>
          <h1 className="ap">Esta página no existe</h1>
          <p className="ap t2" style={{ fontSize: 21, maxWidth: '28em' }}>Puede que haya cambiado de dirección. Desde aquí llegas a lo más buscado.</p>
          <div className="fila-bt ap">
            <Link className="bt" href="/">Ir al inicio</Link>
            <Link className="bt sv" href="/#servicios">Ver servicios</Link>
            <Link className="bt sv" href="/blog">Leer el blog</Link>
          </div>
        </div>
      </section>
    </Web>
  );
}
