'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import Pal from '../Pal';

const PANTALLAS = [
  { t: 'Mesas', src: '/inicio/mesas.webp', d: 'El salón de un vistazo: qué mesa está libre, ocupada o pidió la cuenta.', alt: 'Pantalla de Cuadral con ocho mesas y su estado, con datos de prueba' },
  { t: 'Pedido', src: '/inicio/pedido.webp', d: 'Tres toques y el pedido queda armado, con el precio en las dos monedas.', alt: 'Pantalla de Cuadral con el menú y un pedido, con datos de prueba' },
  { t: 'Cobro', src: '/inicio/cobro.webp', d: 'La app avisa cuando la cuenta cuadra. Antes de eso no deja cerrar.', alt: 'Pantalla de Cuadral cobrando una cuenta, con datos de prueba' },
];

export default function Trabajo() {
  const [k, setK] = useState(0);
  return (
    <section className="sec tono-b" id="trabajo" style={{ paddingTop: 'clamp(36px, 3.4vw, 48px)' }}>
      <div className="w" data-ver>
        <h2><Pal>Trabajo que ya puedes ver</Pal></h2>
        <div className="trabajos">
          <article className="tl ap fijo trb c3">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <h3>Cuadral</h3>
              <div role="group" aria-label="Pantallas de Cuadral" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {PANTALLAS.map((p, i) => <button key={p.t} type="button" className="tb" aria-pressed={i === k} onClick={() => setK(i)}>{p.t}</button>)}
              </div>
            </div>
            <p aria-live="polite">Sistema de punto de venta para restaurantes, en desarrollo. {PANTALLAS[k].d}</p>
            <div className="pantallas">
              {PANTALLAS.map((p, i) => <img key={p.t} src={p.src} alt={i === k ? p.alt : ''} width={1300} height={813} loading="lazy" decoding="async" style={{ opacity: i === k ? 1 : 0 }} />)}
            </div>
          </article>
          <a className="tl ap fijo trb c1" href="https://kimia-martinez-portfolio.vercel.app/" target="_blank" rel="noopener" style={{ '--n': 1 } as React.CSSProperties}>
            <h3 style={{ minHeight: 48, display: 'flex', alignItems: 'center' }}>Kimia Martínez</h3>
            <p>Portafolio web para una creadora de contenido de Valencia, con su trayectoria, sus reels y sus canales.</p>
            <span className="mas" style={{ justifyContent: 'flex-start', minHeight: 0, fontWeight: 700 }}>Visitar la página</span>
            <img src="/inicio/kimia.webp" alt="Portada del portafolio de Kimia Martínez, con su nombre en grande y un retrato" width={1400} height={875} loading="lazy" decoding="async" style={{ width: '100%', aspectRatio: 1.6, objectFit: 'cover', objectPosition: 'top', borderRadius: 20, marginTop: 'auto' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
