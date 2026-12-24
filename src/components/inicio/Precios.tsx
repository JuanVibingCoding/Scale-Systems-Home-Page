'use client';

import { useState } from 'react';
import Pal from '../Pal';
import { usePedido } from '../Pedido';
import { PLANES, SERVICIOS } from '@/lib/sitio';

const COBROS = [
  { x: 'El precio depende del tipo de página y de lo que deba hacer.', cta: 'Cotizar mi página', r: ['Página de venta, corporativa o tienda en línea', 'Rediseño que conserva lo que ya funciona', 'Apruebas el diseño antes de construir', 'Mantenimiento, si lo quieres'] },
  { x: 'El precio depende de las herramientas y procesos que conectemos.', cta: 'Cotizar automatización', r: ['Conectamos lo que ya usas', 'Reglas definidas contigo', 'Facturación con la tasa del día', 'Monitoreo y ajustes'] },
];

export default function Precios() {
  const { lleva } = usePedido();
  const [k, setK] = useState(0);
  const [pl, setPl] = useState(0);
  const bot = k === 2, plan = PLANES[pl], mes = bot && plan.mes;
  const c = bot ? { x: 'El plan depende de cuánto te escriben al mes.', cta: plan.mes ? `Elegir ${plan.nombre}` : 'Consultar', r: plan.lista } : COBROS[k];

  return (
    <section className="sec tono-b" id="precios" style={{ paddingBottom: 0 }}>
      <div className="w" data-ver>
        <div className="dos pie">
          <h2><Pal>Cómo se cobra cada servicio</Pal></h2>
          <div className="seg ap" role="group" aria-label="Servicio">
            <i style={{ transform: `translateX(${k * 100}%)` }} />
            {SERVICIOS.map((s, i) => <button key={s.id} type="button" aria-pressed={i === k} onClick={() => setK(i)}>{s.corto}</button>)}
          </div>
        </div>
        <div className={`tl ap fijo precio ${SERVICIOS[k].color}`} aria-live="polite" style={{ '--n': 1 } as React.CSSProperties}>
          <div>
            <h3>{SERVICIOS[k].nombre}</h3>
            <p className="cifra" style={{ fontSize: mes ? 'clamp(62px, 7.6vw, 104px)' : 'clamp(44px, 5.6vw, 76px)', margin: '14px 0 16px' }}>{bot ? plan.precio : 'Por proyecto'}{mes && <span>al mes</span>}</p>
            <p style={{ maxWidth: '24em', marginBottom: 22 }}>{c.x}</p>
            {bot && (
              <div role="group" aria-label="Plan" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                {PLANES.map((p, i) => <button key={p.nombre} type="button" className="tb" aria-pressed={i === pl} onClick={() => setPl(i)}>{p.nombre}</button>)}
              </div>
            )}
            <a className="bt ng" href="#contacto" onClick={() => lleva(k, bot ? plan.nombre : '')}>{c.cta}</a>
          </div>
          <ul className="incluye">{c.r.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
