'use client';

import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { sendMessage, type ChatMessage } from '@/lib/chat-api';
import { whatsapp } from '@/lib/sitio';

const SALUDO = 'Hola, soy Scale, el asistente de Scale Systems. ¿Qué te gustaría mejorar en tu negocio?';

export default function Asistente({ alCerrar }: { alCerrar: () => void }) {
  const [charla, setCharla] = useState<ChatMessage[]>([]);
  const [txt, setTxt] = useState('');
  const [espera, setEspera] = useState(false);
  const [fallo, setFallo] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const cerrar = useRef(alCerrar);
  cerrar.current = alCerrar;

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    campo.current?.focus();
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') cerrar.current(); };
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('keydown', tecla); antes?.focus?.(); };
  }, []);

  useEffect(() => { lista.current?.scrollTo({ top: lista.current.scrollHeight }); }, [charla, espera, fallo]);

  const manda = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = txt.trim();
    if (!t || espera) return;
    const previa = charla;
    setCharla([...previa, { role: 'user', text: t }]);
    setTxt('');
    setFallo('');
    setEspera(true);
    try {
      const reply = await sendMessage(t, previa);
      setCharla([...previa, { role: 'user', text: t }, { role: 'ai', text: reply }]);
    } catch (x) {
      setCharla(previa);
      setTxt(t);
      setFallo((x as Error).message || 'No pude responder.');
    } finally {
      setEspera(false);
      campo.current?.focus();
    }
  };

  return (
    <div className="asis" role="dialog" aria-label="Asistente de Scale Systems">
      <div className="wh">
        <span>Scale<small>Asistente con IA. Puede equivocarse.</small></span>
        <button type="button" className="cerrar" onClick={alCerrar} aria-label="Cerrar el asistente">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="ms" ref={lista} role="log" aria-live="polite" tabIndex={0} aria-label="Conversación">
        <div className="g e">{SALUDO}</div>
        {charla.map((m, i) => <div key={i} className={`g ${m.role === 'user' ? 's' : 'e'}`}>{m.role === 'user' ? m.text : <ReactMarkdown>{m.text}</ReactMarkdown>}</div>)}
        {espera && <div className="g e"><span className="escribe"><span className="oculto">Escribiendo</span><i /><i /><i /></span></div>}
        {fallo && <div className="g e" role="alert">{fallo} También puedes <a href={whatsapp('Hola, tengo una pregunta.')}>escribirnos por WhatsApp</a>.</div>}
      </div>
      <form onSubmit={manda}>
        <input ref={campo} value={txt} onChange={(e) => setTxt(e.target.value)} maxLength={1000} placeholder="Escribe tu pregunta" aria-label="Escribe tu pregunta" autoComplete="off" />
        <button type="submit" className="bt chico" style={{ minHeight: 52 }} disabled={!txt.trim() || espera}>Enviar</button>
      </form>
    </div>
  );
}
