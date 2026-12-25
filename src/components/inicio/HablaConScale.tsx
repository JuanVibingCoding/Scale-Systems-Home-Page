'use client';

import Pal from '../Pal';
import Charla from '../Charla';
import EnviarFicha from '../EnviarFicha';
import { useCharla } from '@/lib/charla';
import { filasDe } from '@/lib/charla-tipos';

/** El asistente de verdad, con la ficha que va llenando: así ve un cliente lo que compra. */
export default function HablaConScale() {
  const { ficha, datos } = useCharla();
  const filas = filasDe(ficha);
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
            {datos === 'enviado' ? <p>Esta ficha ya le llegó al equipo.</p> : datos === 'pide' ? <p>Escribe tu nombre y tu WhatsApp en el chat para enviarla.</p> : algo ? <EnviarFicha /> : <p>En tu negocio, cada conversación termina en una ficha como esta.</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
