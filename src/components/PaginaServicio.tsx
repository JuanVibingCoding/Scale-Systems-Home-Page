import Link from 'next/link';
import Pal from './Pal';
import Etapas from './Etapas';
import AbrirAsistente from './AbrirAsistente';
import { Pedir } from './Pedido';
import { Chat, Flujo, FLUJO_PEDIDO, PaginaBlusa, Preguntas } from './piezas';
import NotaBlog from './blog/BlogCard';
import type { BlogPost } from '@/lib/blog';
import { PLANES, SERVICIOS, whatsapp } from '@/lib/sitio';
import { CAPACIDADES, EJEMPLOS_AUTO, MODALIDADES, PROCESOS, SERVICIO } from '@/content/servicios';

const n = (i: number) => ({ '--n': i }) as React.CSSProperties;

const VITRINA = [
  <PaginaBlusa key="v" />,
  <Flujo key="v" pasos={FLUJO_PEDIDO} />,
  <Chat key="v" negocio="Boutique Alma" mensajes={['¿Tienen la blusa en talla M?', 'Sí, quedan 4 y cuestan $45. ¿Te la enviamos o la retiras?', 'Envío a Valencia', 'Son $48 con el envío. ¿Confirmo tu pedido?']} />,
];

/** Colores de los seis bloques de "qué incluye": manda el color del servicio. */
const BLOQUES = [
  ['c1', '', '', 'c3', 'c2', ''],
  ['c2', '', '', 'c1', 'c3', ''],
  ['c3', '', '', 'c2', 'c1', ''],
];

function Modalidades() {
  return (
    <section className="sec tono-b">
      <div className="w" data-ver>
        <h2><Pal>Tres formas de empezar</Pal></h2>
        <div className="planes">
          {MODALIDADES.map((m, i) => (
            <article key={m.t} className={`tl ap fijo sv3 ${['c3', 'c1', 'c2'][i]}`} style={n(i)}>
              <h3>{m.t}</h3><p>{m.d}</p>
              <ul>{m.l.map((x) => <li key={x}>{x}</li>)}</ul>
              <Pedir serv={0} className="bt ng">Cotizar</Pedir>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ejemplos() {
  return (
    <section className="sec tono-b">
      <div className="w" data-ver>
        <h2><Pal>Cómo se vería en tu negocio</Pal></h2>
        <p className="ap t2" style={{ marginTop: 18 }}>Son ejemplos de lo que se puede conectar. El tuyo lo definimos contigo.</p>
        <div className="planes">
          {EJEMPLOS_AUTO.map((e, i) => (
            <article key={e.t} className={`tl ap fijo ${['c2', 'c3', 'c1'][i]}`} style={n(i)}>
              <h3 style={{ fontSize: 34 }}>{e.t}</h3>
              <dl className="caso">
                <dt>El problema</dt><dd>{e.reto}</dd>
                <dt>Lo que hacemos</dt><dd>{e.hacemos}</dd>
                <dt>Lo que cambia</dt><dd>{e.cambia}</dd>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capacidades() {
  return (
    <section className="sec tono-b">
      <div className="w" data-ver>
        <h2><Pal>Todo lo que puede atender</Pal></h2>
        <table className="tabla ap">
          <thead><tr><th scope="col">Área</th><th scope="col">Qué hace</th></tr></thead>
          <tbody>{CAPACIDADES.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="w" data-ver id="planes" style={{ marginTop: 'var(--aire)' }}>
        <h2><Pal>Planes según cuánto te escriben</Pal></h2>
        <div className="planes">
          {PLANES.map((p, i) => (
            <article key={p.nombre} className={`tl ap fijo sv3 ${['c3', 'c1', 'c2'][i]}`} style={n(i)}>
              <h3 style={{ fontSize: 26 }}>{p.nombre}</h3>
              <div className="cifra" style={{ fontSize: p.mes ? 76 : 54, minHeight: 76, display: 'flex', alignItems: 'flex-end', marginTop: 14 }}>{p.precio}{p.mes && <span style={{ lineHeight: 1.6 }}>al mes</span>}</div>
              <p style={{ marginTop: 14 }}>{p.para}</p>
              <ul>{p.lista.map((x) => <li key={x}>{x}</li>)}</ul>
              <Pedir serv={2} plan={p.nombre} className="bt ng">{p.mes ? `Elegir ${p.nombre}` : 'Consultar'}</Pedir>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROPIA = [Modalidades, Ejemplos, Capacidades];

export default function PaginaServicio({ id, notas }: { id: string; notas: BlogPost[] }) {
  const k = SERVICIOS.findIndex((s) => s.id === id);
  const s = SERVICIO[id], base = SERVICIOS[k], p = PROCESOS[k], Propia = PROPIA[k];

  return (
    <>
      <section className="sec tono-a tope">
        <div className="w dos entra">
          <div>
            <nav className="miga ap" aria-label="Ruta"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><span aria-current="page">{base.nombre}</span></nav>
            <h1><Pal>{s.h1}</Pal></h1>
            <p className="entrada t2 ap" style={n(3)}>{s.entrada}</p>
            <div className="fila-bt ap" style={n(4)}>
              <Pedir serv={k}>{s.cta}</Pedir>
              {k === 2
                ? <AbrirAsistente className="bt sv">Hablar con el nuestro</AbrirAsistente>
                : <a className="bt sv" href={whatsapp(`Hola, quiero información sobre ${base.nombre.toLowerCase()}.`)}>Escribir por WhatsApp</a>}
            </div>
          </div>
          <div className="vitrina ap fijo" style={n(4)}>{VITRINA[k]}</div>
        </div>
      </section>

      <section className="sec tono-b">
        <div className="w" data-ver>
          <h2><Pal>{s.males.titulo}</Pal></h2>
          <div className="males">{s.males.lista.map(([t, d], i) => <div key={t} className="ap" style={n(i % 2)}><h3>{t}</h3><p className="t2">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="sec tono-a">
        <div className="w" data-ver>
          <h2><Pal>{s.incluye.titulo}</Pal></h2>
          <div className="bento">
            {s.incluye.lista.map(([t, d], i) => (
              <div key={t} className={`ap fijo ${BLOQUES[k][i] || 'osc-t'} ${['larga', '', '', 'larga', 'ancha', 'ancha'][i]}`} style={n(i % 3)}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Propia />

      <section className="sec tono-a">
        <div className="w" data-ver>
          <h2><Pal>{['Cómo la hacemos', 'Cómo lo conectamos', 'Cómo lo preparamos'][k]}</Pal></h2>
          <Etapas etapas={p.etapas} />
          <p className="ap" style={{ marginTop: 32, fontSize: 20, fontWeight: 600 }}>{p.plazo}</p>
        </div>
      </section>

      <section className="sec tono-b" id="preguntas">
        <div className="w pregs" data-ver>
          <div>
            <h2><Pal>Preguntas frecuentes</Pal></h2>
            <p className="ap t2" style={{ marginTop: 18 }}>Si falta la tuya, <a href={whatsapp(`Hola, tengo una pregunta sobre ${base.nombre.toLowerCase()}.`)}>escríbenos por WhatsApp</a>.</p>
          </div>
          <Preguntas lista={s.preguntas} />
        </div>
      </section>

      <section className="sec tono-a">
        <div className="w" data-ver>
          <h2><Pal>Se lleva bien con lo demás</Pal></h2>
          <div className="otros">
            {SERVICIOS.map((o, i) => o.id !== id && (
              <Link key={o.id} href={`/servicio/${o.id}`} className={`tl ap fijo ${o.color}`}><h3 style={{ fontSize: 34 }}>{o.nombre}</h3><p>{SERVICIO[o.id].resumen}</p><span className="mas" style={{ justifyContent: 'flex-start' }}>{['Ver diseño web', 'Ver automatización', 'Ver chatbots'][i]}</span></Link>
            ))}
          </div>
          {notas.length > 0 && (
            <div style={{ marginTop: 'var(--aire)' }}>
              <h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}>Para leer con calma</h2>
              <div className="notas">{notas.map((x) => <NotaBlog key={x.slug} post={x} nivel={3} />)}</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
