'use client';

import { useEffect, useRef, useState } from 'react';
import Pal from '../Pal';
import { FORMAS } from '../formas';
import { sinMovimiento, useEscena } from '@/lib/use-escena';

const ASTRO = [[100, 98], [100, 98], [365, 62], [630, 36], [1080, 78], [1080, 78]];

/** Un pedido desde las 11:40 p. m. hasta la mañana. `paso` va de 1 a 5; 5 es el final. */
export default function Noche() {
  const [paso, setPaso] = useState(5);
  const [fija, setFija] = useState(false);
  const reloj = useRef<ReturnType<typeof setInterval>>(undefined);
  const video = useRef<HTMLVideoElement>(null);

  const rodar = () => {
    clearInterval(reloj.current);
    if (sinMovimiento()) return;
    if (video.current) video.current.preload = 'auto';
    setPaso(1);
    reloj.current = setInterval(() => setPaso((p) => Math.min(p + 1, 5)), 1400);
  };
  const ref = useEscena<HTMLDivElement>(() => setPaso(0), rodar);

  useEffect(() => { setFija(sinMovimiento()); return () => clearInterval(reloj.current); }, []);

  useEffect(() => {
    if (paso === 5) clearInterval(reloj.current);
    const v = video.current;
    if (!v || sinMovimiento()) return;
    if (paso === 4) {
      v.muted = true;
      v.currentTime = 0;
      v.playbackRate = 0.75;
      v.play().catch(() => {});
    } else if (paso < 4) {
      v.pause();
      v.currentTime = 0;
    }
  }, [paso]);

  const [ax, ay] = ASTRO[paso];
  const alba = paso >= 4 ? 1 : 0;
  const v = (n: number) => (paso >= n ? 1 : 0);

  return (
    <section className="noc" id="juntos" data-p={paso}>
      <div className="amb" /><div className="amb alba" style={{ opacity: alba }} /><div className="amb manana" style={{ opacity: v(5) }} />
      <div className="w" data-ver ref={ref} style={{ position: 'relative' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px 60px' }}>
          <h2><Pal corte="noche.">Un pedido entra de noche. Al abrir, ya está listo.</Pal></h2>
          <button type="button" className="bt bl ap" onClick={rodar}>{paso < 5 ? 'Pasa la noche' : 'Repetir la noche'}</button>
        </div>
        <svg className="arco gra" viewBox="0 0 1240 130" aria-hidden="true">
          <path d="M10 126C330 6 910 6 1230 126" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="3" strokeDasharray="1 12" strokeLinecap="round" />
          <g fill="none" stroke="#03fa6e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 1 - alba, transition: 'opacity 1s' }}><path d="m262 88-8 7 8 7M536 62l-7 16M826 34l8 7-8 7M1010 74l-6 14M640 74l8 7-8 7M330 92l-6 14" /></g>
          <g className="astro" style={{ transform: `translate(${ax}px, ${ay}px)` }}>
            <path d="M10 -30A31 31 0 1 0 30 12A25 25 0 0 1 10 -30Z" fill="#f4f1dc" style={{ opacity: 1 - alba, transition: 'opacity .8s' }} />
            <g style={{ opacity: alba, transition: 'opacity .8s' }}><g className="gir"><path d={FORMAS[3][0]} fill="#f4f36e" transform="scale(.46)" /></g></g>
          </g>
        </svg>
        <div className="hrs">
          <div>
            <p className="hr">11:40 p. m.</p>
            <div className={`pc ${v(1) ? 'c1' : ''}`} data-v={v(1)}>
              <h3>Tu página la recibe</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--ti, #ffffff17)', borderRadius: 20, padding: '7px 12px 7px 7px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/inicio/blusa.webp" alt="Blusa de lino crema" width={60} height={60} loading="lazy" style={{ width: 60, height: 60, borderRadius: 14, objectFit: 'cover', flex: 'none' }} />
                <b style={{ fontSize: 17, lineHeight: 1.2 }}>Blusa de lino<br />$45</b>
              </div>
              <p>María busca una blusa y entra a tu tienda.</p>
            </div>
          </div>
          <div>
            <p className="hr">11:42 p. m.</p>
            <div className={`pc ${v(2) ? 'c3' : ''}`} data-v={v(2)}>
              <h3>Tu chatbot le responde</h3>
              <div className="g e" style={{ maxWidth: '100%', fontSize: 16, lineHeight: 1.35 }}>Sí, hay en talla M. ¿Te la enviamos?</div>
              <p>Conoce tus precios y tus políticas.</p>
            </div>
          </div>
          <div>
            <p className="hr">11:45 p. m.</p>
            <div className={`pc ${v(3) ? 'c2' : ''}`} data-v={v(3)}>
              <h3>La factura sale sola</h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <b style={{ fontSize: 42, letterSpacing: '-.045em', lineHeight: 1 }}>$48</b>
                <span style={{ display: 'flex', gap: 6 }}><span className="uni" /><span className="uni" /><span className="uni" /><span className="uni no" /></span>
              </div>
              <p>Incluye el envío y descuenta la blusa del inventario.</p>
            </div>
          </div>
          <div>
            <p className="hr">8:00 a. m.</p>
            <div className="pc pcv" data-v={v(4)}>
              {fija ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/inicio/tienda-abierta.webp" alt="Una tienda con la puerta abierta al amanecer y un pedido en una caja sobre el mostrador" width={1120} height={630} loading="lazy" />
              ) : (
                <video ref={video} src="/inicio/tienda.mp4" poster="/inicio/tienda-poster.webp" muted playsInline preload="none" aria-label="La dueña abre la puerta de su tienda al amanecer. El pedido espera en una caja sobre el mostrador." />
              )}
              <h3>Tú solo empacas</h3>
              <p>El nombre, la dirección y el pedido te esperan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
