'use client';

import Pal from '../Pal';
import Charla from '../Charla';
import EnviarFicha from '../EnviarFicha';
import { useCharla } from '@/lib/charla';
import { SERVICIOS } from '@/lib/sitio';

/** El asistente de verdad, con la ficha que va llenando: así ve un cliente lo que compra. */
export default function HablaConScale() {
  const { ficha } = useCharla();
  const servicio = SERVICIOS.find((s) => s.id === ficha.servicio)?.nombre ?? '';
  const filas = [
    ['Negocio', ficha.negocio], ['Ciudad', ficha.ciudad], ['Qué le pasa', ficha.problema], ['Le conviene', servicio],
  ];
  const algo = filas.some(([, v]) => v);
  return (
    <section className="sec tono-b" id="habla">
      <div className="w" data-ver>
        <h2><Pal>Ahora habla con el nuestro</Pal></h2>
        <p className="ap t2" style={{ marginTop: 18, maxWidth: '34em' }}>Este sí responde en vivo. Cuéntale de tu negocio y mira cómo anota lo importante mientras conversan.</p>
        <div className="habla">
          <div className="ap fijo marco" style={{ '--n': 1 } as React.CSSProperties}><Charla /></div>
          <aside className="ap fijo c1 ficha" style={{ '--n': 2 } as React.CSSProperties} aria-label="Lo que anotó el asistente">
            <h3>Así te llegaría este cliente</h3>
            <dl aria-live="polite">
              {filas.map(([t, v]) => <div key={t} data-v={v ? 1 : 0}><dt>{t}</dt><dd key={v}>{v || 'Todavía no lo sabe'}</dd></div>)}
            </dl>
            {algo ? <EnviarFicha /> : <p>En tu negocio, cada conversación termina en una ficha como esta.</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
