import Link from 'next/link';
import Pal from '../Pal';
import { Pedir } from '../Pedido';
import { Chat, Flujo, PaginaCafe } from '../piezas';
import { SERVICIOS } from '@/lib/sitio';

const TARJETAS = [
  { d: 'A la medida de tu negocio, para que el visitante compre, agende o te escriba.', l: ['Desde cero o rediseño', 'Rápida y preparada para Google', 'Con mantenimiento, si lo quieres'], cta: 'Quiero una página', mas: 'Qué incluye el diseño web', v: <PaginaCafe /> },
  { d: 'Tus herramientas conectadas, para que nadie copie datos de un lado a otro.', l: ['CRM, correo, web y facturación', 'En bolívares con la tasa del día', 'Si se va la conexión, retoma sola'], cta: 'Quiero automatizar', mas: 'Qué incluye la automatización', v: <Flujo pasos={[['mensaje', 'WhatsApp', 'Piden una cita'], ['agenda', 'Agenda', 'Reserva la hora'], ['aviso', 'Aviso', 'Un día antes']]} /> },
  { d: 'Entrenados con tu información para responder, agendar y tomar pedidos.', l: ['WhatsApp, Instagram y tu página', 'A cualquier hora, también feriados', 'Lo difícil pasa a tu equipo'], cta: 'Quiero un chatbot', mas: 'Qué incluye un chatbot', v: <Chat negocio="Tienda de repuestos" mensajes={['¿Tienen frenos para Corolla 2014?', 'Sí, a $28 el juego. ¿Te los apartamos?']} /> },
];

export default function Servicios() {
  return (
    <section className="sec tono-b" id="servicios">
      <div className="w" data-ver>
        <div className="dos pie">
          <h2><Pal>Hacemos tres cosas y las conectamos</Pal></h2>
          <div className="ap exp">
            <p className="anos"><b>+25</b>años haciendo páginas web</p>
            <p className="t2">Puedes empezar por una sola. Las demás se suman cuando te hagan falta.</p>
          </div>
        </div>
        <div className="carr" role="region" aria-label="Servicios" tabIndex={0} style={{ marginTop: 36 }}>
          {TARJETAS.map((t, i) => (
            <article key={t.cta} className={`tl ap fijo sv3 ${SERVICIOS[i].color}`} style={{ '--n': i } as React.CSSProperties}>
              <h3>{SERVICIOS[i].nombre}</h3>
              <p>{t.d}</p>
              <div className="mini">{t.v}</div>
              <ul>{t.l.map((x) => <li key={x}>{x}</li>)}</ul>
              <Pedir serv={i} className="bt ng">{t.cta}</Pedir>
              <Link className="mas" href={`/servicio/${SERVICIOS[i].id}`}>{t.mas}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
