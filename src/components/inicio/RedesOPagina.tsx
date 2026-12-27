'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Pal from '../Pal';
import { PaginaBlusa } from '../piezas';
import { sinMovimiento } from '@/lib/use-escena';

const MODOS = ['Solo redes', 'Con tu página'];
const RAZONES = [
  [['El algoritmo decide', 'Si baja tu alcance, menos gente te ve.'], ['Compites en el mismo feed', 'Tu competencia aparece al lado.'], ['Los seguidores no son tuyos', 'Si se bloquea la cuenta, los pierdes.'], ['No hay datos', 'No puedes darles seguimiento.']],
  [['Tú decides qué se ve', 'Tu diseño, tu orden y tu oferta.'], ['Aquí solo estás tú', 'Nadie más vende en tu página.'], ['Los datos son tuyos', 'Cada contacto queda en tu sistema.'], ['Trabaja con lo demás', 'Se une a tu chatbot, tu CRM y tu facturación.']],
];

export default function RedesOPagina() {
  const [m, setM] = useState(1);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || sinMovimiento()) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec tono-a" id="web">
      <div className="w dos" data-ver>
        <div>
          <h2><Pal corte="prestadas.">Las redes son prestadas. Tu página es tuya.</Pal></h2>
          <div className="seg ap" role="group" aria-label="Comparar" style={{ margin: '28px 0 14px', maxWidth: 420, '--s': 2 } as React.CSSProperties}>
            <i style={{ transform: `translateX(${m * 100}%)` }} />
            {MODOS.map((t, i) => <button key={t} type="button" aria-pressed={i === m} onClick={() => setM(i)}>{t}</button>)}
          </div>
          <div className="ap" aria-live="polite" style={{ '--n': 1 } as React.CSSProperties}>
            {RAZONES[m].map(([a, b]) => <div className="rz" key={a}><b>{a}</b><span className="t2">{b}</span></div>)}
          </div>
          <p className="ap" style={{ '--n': 2, marginTop: 26 } as React.CSSProperties}><Link className="bt sv" href="/servicio/diseno-web">Ver más de diseño web</Link></p>
        </div>
        <div className="ap esc fijo" data-m={m} style={{ '--n': 1 } as React.CSSProperties}>
          <div className="cap red">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, lineHeight: 1.3 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/inicio/blusa.webp" alt="" width={48} height={48} loading="lazy" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
              <span><b style={{ display: 'block' }}>boutique.alma</b><small style={{ fontSize: 15, color: '#4d5568' }}>Entre todas las demás</small></span>
            </div>
            <div className="igr" role="img" aria-label="Cuadrícula de fotos de una boutique en una red social">
              {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ backgroundPosition: `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%` }} />)}
            </div>
          </div>
          <div className="cap pag">
            <PaginaBlusa><video ref={video} src="/inicio/blusa.mp4" poster="/inicio/blusa-poster.webp" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} /></PaginaBlusa>
          </div>
        </div>
      </div>
    </section>
  );
}
