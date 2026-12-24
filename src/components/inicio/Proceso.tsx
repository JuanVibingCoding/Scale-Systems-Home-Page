'use client';

import { useState } from 'react';
import Pal from '../Pal';
import Etapas from '../Etapas';
import { PROCESOS } from '@/content/servicios';
import { SERVICIOS } from '@/lib/sitio';

export default function Proceso() {
  const [k, setK] = useState(0);
  const p = PROCESOS[k];
  return (
    <section className="sec tono-a">
      <div className="w" data-ver>
        <div className="dos pie">
          <h2><Pal>Cómo trabajamos contigo</Pal></h2>
          <div className="seg ap" role="group" aria-label="Servicio">
            <i style={{ transform: `translateX(${k * 100}%)` }} />
            {SERVICIOS.map((s, i) => <button key={s.id} type="button" aria-pressed={i === k} onClick={() => setK(i)}>{s.corto}</button>)}
          </div>
        </div>
        <Etapas etapas={p.etapas} />
        <p className="ap" aria-live="polite" style={{ marginTop: 32, fontSize: 20, fontWeight: 600 }}>{p.plazo}</p>
      </div>
    </section>
  );
}
