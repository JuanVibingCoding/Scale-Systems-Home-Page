'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import DejaDatos from './DejaDatos';
import EnviarFicha from './EnviarFicha';
import { envia, reinicia, useCharla } from '@/lib/charla';
import { resumenDe } from '@/lib/charla-tipos';
import { whatsapp } from '@/lib/sitio';

const SALUDO = 'Hola, soy el asistente de Scale Systems. Cuéntame de tu negocio y vemos qué te serviría, o si todavía no necesitas nada.';
const INICIOS = ['Vendo por Instagram y no doy abasto', '¿Cuánto cuesta un chatbot?', 'Mi página no trae clientes'];

const HABLA = /^\**(cliente|customer|tu chatbot|your chatbot)\**:\**\s*/i;

/** Texto con párrafos, listas, negritas y conversaciones de ejemplo ("Cliente:", "Tu chatbot:"). Nunca interpreta HTML ni imágenes que vengan del modelo. */
function Texto({ children }: { children: string }) {
  const negritas = (s: string) => s.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? <b key={i}>{x}</b> : <Fragment key={i}>{x}</Fragment>));
  return children.split(/\n+/).filter((p) => p.trim()).map((p, i) => {
    const quien = p.match(HABLA)?.[1];
    if (quien) return <p key={i} className={/chatbot/i.test(quien) ? 'ej bot' : 'ej'}><small>{quien}</small>{negritas(p.replace(HABLA, ''))}</p>;
    return <p key={i} className={/^[-*•] /.test(p) ? 'punto' : undefined}>{negritas(p.replace(/^[-*•] /, ''))}</p>;
  });
}

/** La conversación con el asistente. Se usa dentro de la portada y en el diálogo de las demás páginas. */
export default function Charla({ enfoca, alCerrar }: { enfoca?: boolean; alCerrar?: () => void }) {
  const { mensajes, opciones, espera, fallo, fin, ficha, datos, donde } = useCharla();
  const [txt, setTxt] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const resumen = resumenDe(ficha);
  const saludo = `Hola, vengo de hablar con el asistente de la página.${resumen ? `\n${resumen}` : ''}`;
  const sugeridas = mensajes.length ? opciones : INICIOS;

  useEffect(() => { if (enfoca) campo.current?.focus(); }, [enfoca]);
  useEffect(() => { if (mensajes.length) lista.current?.scrollTo({ top: lista.current.scrollHeight }); }, [mensajes, espera, fallo, datos]);

  const manda = async (t: string, desdeCaja = false) => {
    if (!t.trim() || espera) return;
    if (desdeCaja) setTxt('');
    if (!(await envia(t))) setTxt(t);
    if (desdeCaja) campo.current?.focus({ preventScroll: true });
  };

  return (
    <div className="charla">
      <div className="wh">
        <span>Asistente de Scale Systems<small>Responde con IA. Puede equivocarse.</small></span>
        <span>
          {mensajes.length > 0 && <button type="button" className="nueva" onClick={reinicia} disabled={espera}>Reiniciar</button>}
          {alCerrar && (
            <button type="button" className="cerrar" onClick={alCerrar} aria-label="Cerrar el asistente">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </button>
          )}
        </span>
      </div>
      <div className="ms" ref={lista} role="log" aria-live="polite" tabIndex={0} aria-label="Conversación">
        <div className="g e">{SALUDO}</div>
        {mensajes.map((m, i) => <div key={i} className={`g ${m.de === 'persona' ? 's' : 'e'}`}>{m.de === 'persona' ? m.texto : <Texto>{m.texto}</Texto>}</div>)}
        {espera && <div className="g e"><span className="escribe"><span className="oculto">Escribiendo</span><i /><i /><i /></span></div>}
        {fallo && <div className="g e" role="alert">{fallo} También puedes <a href={whatsapp(saludo)}>escribirnos por WhatsApp</a>.</div>}
        {datos === 'pide' && !espera && <DejaDatos />}
        {datos === 'enviado' && <div className="g e listo" role="status"><b>Listo, ya lo tiene el equipo.</b> Te escribirán a {donde} en menos de 24 horas hábiles.</div>}
        {!espera && !fin && datos !== 'pide' && sugeridas.length > 0 && <div className="ops" role="group" aria-label="Respuestas rápidas">{sugeridas.map((o) => <button key={o} type="button" onClick={() => manda(o)}>{o}</button>)}</div>}
      </div>
      {alCerrar && !datos && <EnviarFicha className="pasa" />}
      {fin ? (
        <div className="fin"><a className="bt" href={whatsapp(saludo)}>Seguir por WhatsApp</a></div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); manda(txt, true); }}>
          <input ref={campo} value={txt} onChange={(e) => setTxt(e.target.value)} maxLength={600} placeholder="Escribe tu mensaje" aria-label="Escribe tu mensaje" autoComplete="off" />
          <button type="submit" className="bt chico" style={{ minHeight: 52 }} disabled={!txt.trim() || espera}>Enviar</button>
        </form>
      )}
    </div>
  );
}
