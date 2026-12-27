'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Pal from '../Pal';
import { sinMovimiento, useEscena } from '@/lib/use-escena';

const CANALES = [
  { t: 'WhatsApp', c: '#7df0a8', i: 'MR', n: 'María R.', m: 'Pide una blusa talla M con envío', hecho: 'Pedido anotado' },
  { t: 'Instagram', c: '#a9c9ff', i: 'LP', n: 'Luis P.', m: 'Quiere una cita el martes', hecho: 'Cita agendada' },
  { t: 'Tu página', c: '#2f49f5', i: 'AL', n: 'Abastos L.', m: 'Quiere 200 unidades con descuento', hecho: '' },
  { t: 'Correo', c: '#e2f56e', i: 'CG', n: 'Carla G.', m: 'Necesita su factura del lunes', hecho: 'Factura enviada' },
];
const TODOS = [0, 1, 2, 3];

export default function Automatizacion() {
  const [can, setCan] = useState(0);
  const [viajes, setViajes] = useState(0);
  const [llego, setLlego] = useState(TODOS);
  const t1 = useRef<ReturnType<typeof setTimeout>>(undefined);
  const t2 = useRef<ReturnType<typeof setTimeout>>(undefined);
  const para = () => { clearTimeout(t1.current); clearTimeout(t2.current); };
  useEffect(() => para, []);

  const envia = (k: number, fin?: () => void) => {
    para();
    setCan(k);
    if (sinMovimiento()) return;
    setViajes((v) => v + 1);
    setLlego((l) => l.filter((x) => x !== k));
    t1.current = setTimeout(() => { setLlego((l) => [...l, k]); fin?.(); }, 1100);
  };
  const recorre = (k: number) => envia(k, () => { if (k < 3) t2.current = setTimeout(() => recorre(k + 1), 650); });
  const toca = (k: number) => { setLlego(TODOS); envia(k); };

  const ref = useEscena<HTMLDivElement>(() => setLlego([]), () => recorre(0));
  const curva = (k: number) => `M${k === can ? 14 : 0} ${33 + k * 88.6}C260 ${33 + k * 88.6} 250 ${44 + k * 81} 500 ${44 + k * 81}`;

  return (
    <section className="sec tono-b" id="automatizacion">
      <div className="w" data-ver>
        <h2 style={{ maxWidth: '13em' }}><Pal corte="lados.">Te piden por todos lados. Todo cae en un solo lugar.</Pal></h2>
        <p className="ap t2" style={{ fontSize: 20, marginTop: 18, maxWidth: '34em' }}>La automatización anota, agenda y factura. A ti solo te llega lo que necesita una decisión.</p>
        <div className="lados" ref={ref}>
          <div className="ap fijo cans" role="group" aria-label="Canales">
            {CANALES.map((c, k) => <button key={c.t} type="button" className="can" aria-pressed={k === can} onClick={() => toca(k)} style={{ background: c.c, color: k === 2 ? '#fff' : '#10131f' }}>{c.t}</button>)}
          </div>
          <svg className="gra" viewBox="0 0 500 332" aria-hidden="true" style={{ display: undefined, width: '100%' }}>
            {CANALES.map((c, k) => <path key={c.t} d={curva(k)} fill="none" stroke={c.c} strokeOpacity={k === can ? 1 : 0.35} strokeWidth="3" style={{ transition: 'stroke-opacity .4s' }} />)}
            <path className={viajes ? (viajes % 2 ? 'vjA' : 'vjB') : 'vjN'} d={curva(can)} pathLength={100} fill="none" stroke={CANALES[can].c} strokeWidth="22" strokeLinecap="round" />
          </svg>
          <div className="ap lista" style={{ '--n': 1 } as React.CSSProperties}>
            {CANALES.map((c, k) => {
              const ya = llego.includes(k), on = k === can, tuyo = ya && !c.hecho;
              return (
                <div className="fil" key={c.t} style={{ background: on ? 'var(--sl)' : 'transparent', opacity: ya || on ? 1 : 0.38 }}>
                  <span className="ini" aria-hidden="true" style={{ borderRadius: ya ? 14 : 22, background: c.c, color: k === 2 ? '#fff' : '#10131f' }}>{c.i}</span>
                  <span><b>{c.n}</b><small className="t2">{c.m}</small></span>
                  <span className="est" style={{ background: tuyo ? '#e2f56e' : ya ? '#2f49f5' : 'var(--ln)', color: tuyo ? '#10131f' : ya ? '#fff' : 'var(--t)', transform: ya ? 'none' : 'scale(.92)' }}>{ya ? c.hecho || 'Te toca a ti' : on ? 'En camino' : 'En espera'}</span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="ap" style={{ marginTop: 36 }}><Link className="bt sv" href="/servicio/automatizacion">Ver más de automatización</Link></p>
      </div>
    </section>
  );
}
