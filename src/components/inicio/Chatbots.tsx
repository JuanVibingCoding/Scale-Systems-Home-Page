'use client';

import { useState } from 'react';
import Link from 'next/link';
import Pal from '../Pal';

const DUDAS = [
  { q: '¿Tienen la blusa en talla M?', neg: 'Boutique Alma', a: 'Sí, quedan 4 y cuestan $45. ¿Te la enviamos o la retiras?', tipo: 'Venta', det: 'Toma el pedido y calcula el total', c: '#e2f56e', q2: 'Envío a Valencia', a2: 'Son $48 con el envío. ¿Confirmo tu pedido?' },
  { q: 'Quiero una cita el martes', neg: 'Clínica Vera', a: 'Con gusto. Hay espacio a las 10:00 o a las 15:30. ¿Cuál te sirve?', tipo: 'Cita', det: 'Reserva la hora y envía un recordatorio', c: '#c3dcff', q2: 'A las 10:00', a2: 'Reservado. Te lo recuerdo el lunes por aquí.' },
  { q: '¿Dónde está mi pedido?', neg: 'Boutique Alma', a: 'Salió ayer y llega mañana a Valencia.', tipo: 'Consulta', det: 'Busca el pedido y responde', c: '#f7f9fd', q2: '¿A qué hora?', a2: 'Entre las 9:00 y las 12:00. ¿Habrá alguien para recibirlo?' },
  { q: 'Mi blusa llegó manchada', neg: 'Boutique Alma', a: 'Lamento lo que pasó. Ya se lo pasé a una persona del equipo para que lo resuelva contigo.', tipo: 'Reclamo', det: 'Pasa a tu equipo con toda la conversación', c: '#e2f56e', q2: '¿Tengo que explicarlo otra vez?', a2: 'No. Ya tiene tu pedido y lo que me contaste.' },
];

export default function Chatbots() {
  const [k, setK] = useState(0);
  const d = DUDAS[k];
  return (
    <section className="sec tono-a" id="chatbots">
      <div className="w dos" data-ver>
        <div>
          <h2><Pal>Pregúntale como si fueras tu cliente</Pal></h2>
          <div className="ap" role="group" aria-label="Preguntas de ejemplo" style={{ display: 'grid', gap: 10, justifyItems: 'start', marginTop: 30 }}>
            {DUDAS.map((x, i) => <button key={x.q} type="button" className="pil" aria-pressed={i === k} onClick={() => setK(i)}>{x.q}</button>)}
          </div>
          <p className="ap t2" style={{ '--n': 1, marginTop: 26, maxWidth: '26em' } as React.CSSProperties}>Estas son de muestra. El nuestro sí te contesta de verdad: <a href="#habla" style={{ color: 'var(--t)', fontWeight: 600 }}>habla con él</a>.</p>
          <p className="ap" style={{ '--n': 2, marginTop: 22 } as React.CSSProperties}><Link className="bt sv" href="/servicio/chatbots">Ver más de chatbots</Link></p>
        </div>
        <div className="ap fijo" aria-live="polite" style={{ '--n': 1, display: 'grid', gap: 14, color: '#10131f' } as React.CSSProperties}>
          <div style={{ background: '#dfe8d5', borderRadius: 34, overflow: 'hidden', minHeight: 344 }}>
            <div className="wh">{d.neg}<small>Responde el chatbot</small></div>
            <div className="ms" style={{ padding: 22, fontSize: 18 }}>
              <div className="g e">{d.q}</div><div className="g s">{d.a}</div><div className="g e">{d.q2}</div><div className="g s">{d.a2}</div>
            </div>
          </div>
          <div style={{ background: d.c, borderRadius: 28, padding: '18px 26px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '6px 20px', transition: 'background .4s' }}>
            <b style={{ fontSize: 21 }}>{d.tipo}</b><span>{d.det}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
