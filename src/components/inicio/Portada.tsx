'use client';

import { useEffect, useRef, useState } from 'react';
import Pal from '../Pal';
import Particulas from './Particulas';
import { Chat, Flujo, FLUJO_PEDIDO, PaginaBlusa } from '../piezas';
import { usePedido } from '../Pedido';
import { sinMovimiento } from '@/lib/use-escena';
import { SERVICIOS } from '@/lib/sitio';

const EJEMPLOS = ['Mi página no trae clientes', 'Pasamos horas copiando pedidos', 'No alcanzo a responder mensajes'];

const RESPUESTAS = [
  { d: 'Revisamos por qué no convierte y la rediseñamos sin perder lo que ya funciona.', h: 'Qué hacemos primero', l: ['Auditoría de velocidad y Google', 'Prototipo para que lo apruebes', 'Botones que llevan a comprar'], cta: 'Quiero esto' },
  { d: 'Conectamos lo que ya usas para que cada pedido se anote y se facture solo.', h: 'Qué hacemos primero', l: ['Mapa de tu proceso actual', 'Reglas definidas contigo', 'Conexión de tus herramientas'], cta: 'Quiero esto' },
  { d: 'Responde con tu información a cualquier hora y te pasa los casos difíciles.', h: 'Qué hacemos primero', l: ['Revisar qué te preguntan', 'Entrenarlo con tu catálogo', 'Conectar tus canales'], cta: 'Quiero esto' },
  { d: 'Esta demostración solo reconoce problemas comunes. El tuyo lo revisamos contigo.', h: 'Cómo seguimos', l: ['Nos cuentas el problema', 'Te decimos qué servicio aplica', 'El diagnóstico es gratis'], cta: 'Contarlo' },
];

/** Reconoce de qué servicio habla la frase. 3 = no lo sabe. */
function reconoce(frase: string) {
  const t = frase.toLowerCase();
  if (/respond|contest|mensaje|whatsapp|chat|noche|atend/.test(t)) return 2;
  if (/p[aá]gina|web|sitio|google|dise[ñn]|tienda en l/.test(t)) return 0;
  if (/copi|excel|factur|inventario|a mano|manual|horas|cuaderno|tasa|cobr|pedido|cita|correo|datos|tiempo/.test(t)) return 1;
  return 3;
}

export default function Portada() {
  const { lleva } = usePedido();
  const [txt, setTxt] = useState('');
  const [q, setQ] = useState(0);
  const [sel, setSel] = useState(-1);
  const [vis, setVis] = useState(0);
  const dicho = useRef(EJEMPLOS[0]);
  const onda = useRef(0);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);
  const teclas = useRef<ReturnType<typeof setInterval>>(undefined);

  const para = () => { clearTimeout(reloj.current); clearInterval(teclas.current); };
  const suelta = (i: number) => { onda.current = performance.now(); setQ(i); setVis(1); };

  const elige = (i: number, espera = 0) => {
    para();
    const T = EJEMPLOS[i];
    dicho.current = T;
    setSel(i);
    if (sinMovimiento()) { setTxt(T); suelta(i); return; }
    setTxt('');
    setVis(0);
    reloj.current = setTimeout(() => {
      let n = 0;
      teclas.current = setInterval(() => {
        n++;
        setTxt(T.slice(0, n));
        if (n < T.length) return;
        clearInterval(teclas.current);
        reloj.current = setTimeout(() => suelta(i), 420);
      }, 34);
    }, espera);
  };

  useEffect(() => {
    elige(0, 700);
    return para;
    // Solo al cargar: escribe el primer ejemplo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const manda = (e: React.FormEvent) => {
    e.preventDefault();
    const t = txt.trim();
    if (!t) return;
    para();
    dicho.current = t;
    setSel(-1);
    setVis(0);
    reloj.current = setTimeout(() => suelta(reconoce(t)), sinMovimiento() ? 0 : 280);
  };

  const r = RESPUESTAS[q];
  const servicio = SERVICIOS[q as 0 | 1 | 2] as (typeof SERVICIOS)[number] | undefined;

  return (
    <section className="sec tono-a portada" id="inicio">
      <Particulas onda={onda} />
      <div className="w cen entra">
        <h1><Pal corte="frena.">Escribe qué te frena. Mira cómo lo resolvemos.</Pal></h1>
        <p className="ap" style={{ '--n': 3, fontSize: 20, margin: '18px auto 28px', maxWidth: '46em' } as React.CSSProperties}>Somos una agencia de Valencia. Hacemos páginas web, automatizaciones y chatbots con IA para negocios de toda Venezuela.</p>
        <form className="campo ap" style={{ '--n': 4 } as React.CSSProperties} onSubmit={manda}>
          <label htmlFor="frena" className="oculto">Escribe qué te frena en tu negocio</label>
          <input id="frena" type="text" autoComplete="off" maxLength={300} placeholder="Escribe qué te frena en tu negocio" value={txt} onChange={(e) => { para(); setTxt(e.target.value); setSel(-1); }} />
          <button type="submit" className="bt">Enviar</button>
        </form>
        <div className="ap" role="group" aria-label="Problemas de ejemplo" style={{ '--n': 5, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, margin: '20px 0 30px' } as React.CSSProperties}>
          {EJEMPLOS.map((t, i) => <button key={t} type="button" className="chip" aria-pressed={i === sel} onClick={() => elige(i)}>{t}</button>)}
        </div>
        <noscript><style>{'.res[data-v="0"]>*{opacity:1;visibility:visible;transform:none}'}</style></noscript>
        <div className="res" data-v={vis} aria-live="polite">
          <div className={servicio?.color ?? 'c4'}>
            <p style={{ fontWeight: 600, fontSize: 16 }}>Empezaríamos por</p>
            <div>
              <b style={{ display: 'block', fontSize: 36, lineHeight: 1.04, letterSpacing: '-.03em' }}>{servicio?.nombre ?? 'Un diagnóstico'}</b>
              <p style={{ marginTop: 12, lineHeight: 1.4 }}>{r.d}</p>
            </div>
          </div>
          <div style={{ background: '#fff' }}>
            {q === 0 && <PaginaBlusa />}
            {q === 1 && <Flujo pasos={FLUJO_PEDIDO} />}
            {q === 2 && <Chat negocio="Boutique Alma" mensajes={['¿Tienen la blusa en talla M?', 'Sí, quedan 4 y cuestan $45. ¿Te la enviamos o la retiras?', 'Envío a Valencia']} />}
            {q === 3 && <div className="blqs">{SERVICIOS.map((s) => <div key={s.id} className={`blq ${s.color}`}>{s.nombre}</div>)}</div>}
          </div>
          <div>
            <b style={{ fontSize: 20 }}>{r.h}</b>
            <div>{r.l.map((x) => <p className="pt" key={x}>{x}</p>)}</div>
            <a className="bt" href="#contacto" style={{ minHeight: 48 }} onClick={() => lleva(q < 3 ? q : -1, '', dicho.current)}>{r.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
