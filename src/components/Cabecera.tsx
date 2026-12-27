'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ENLACES = [
  ['Diseño web', '/servicio/diseno-web'],
  ['Automatización', '/servicio/automatizacion'],
  ['Chatbots', '/servicio/chatbots'],
  ['Trabajo', '/#trabajo'],
  ['Precios', '/#precios'],
  ['Blog', '/blog'],
] as const;

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Scale Systems, inicio">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cla" src="/logos/scale-systems-claro.webp" alt="Scale Systems" width={618} height={73} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="osc" src="/logos/scale-systems-oscuro.webp" alt="Scale Systems" width={618} height={73} />
    </Link>
  );
}

/** El blog se marca también dentro de un artículo; las secciones de la portada (#) nunca. */
const actual = (h: string, ruta: string) => (h === ruta || (h === '/blog' && ruta.startsWith('/blog/')) ? 'page' as const : undefined);

export default function Cabecera() {
  const menu = useRef<HTMLDetailsElement>(null);
  const ruta = usePathname();
  const cierra = () => menu.current?.removeAttribute('open');

  const cambia = () => {
    const h = document.documentElement;
    const tema = h.dataset.tema === 'claro' ? 'oscuro' : 'claro';
    h.dataset.tema = tema;
    try { localStorage.setItem('tema', tema); } catch { /* navegación privada */ }
  };

  return (
    <header className="cab tono-a">
      <div className="w">
        <Logo />
        <nav className="gra" aria-label="Principal">
          {ENLACES.map(([t, h]) => <Link key={h} href={h} aria-current={actual(h, ruta)}>{t}</Link>)}
        </nav>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button type="button" className="tema" onClick={cambia} aria-label="Cambiar entre claro y oscuro">
            <svg className="sol" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <svg className="luna" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" /></svg>
          </button>
          <a className="bt chico gra" href="#contacto">Pedir diagnóstico</a>
          <details className="menu solo" ref={menu} onKeyDown={(e) => { if (e.key === 'Escape') { cierra(); menu.current?.querySelector('summary')?.focus(); } }}>
            <summary>Menú</summary>
            <nav aria-label="Principal en teléfono">
              {ENLACES.map(([t, h]) => <Link key={h} href={h} aria-current={actual(h, ruta)} onClick={cierra}>{t}</Link>)}
              <a href="#contacto" onClick={cierra}>Contacto</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
