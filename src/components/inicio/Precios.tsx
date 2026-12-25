'use client';

import { useState } from 'react';
import Pal from '../Pal';
import TarjetaPrecio from '../TarjetaPrecio';
import { SERVICIOS } from '@/lib/sitio';

export default function Precios() {
  const [k, setK] = useState(0);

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
        <TarjetaPrecio k={k} />
      </div>
    </section>
  );
}
