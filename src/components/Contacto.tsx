'use client';

import { useRef, useState } from 'react';
import Pal from './Pal';
import { usePedido } from './Pedido';
import { CORREO, SERVICIOS, whatsapp } from '@/lib/sitio';
import { medir } from '@/lib/medir';

type Falta = { nombre?: string; contacto?: string };

const esCorreo = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const esTelefono = (v: string) => /^[+\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15;

function origen() {
  const q = new URLSearchParams(location.search);
  const utm = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((k) => [k, (q.get(k) ?? '').slice(0, 200)]));
  let source = '';
  try {
    const ref = document.referrer && new URL(document.referrer).hostname;
    if (ref && ref !== location.hostname) source = `referral: ${ref}`;
  } catch { /* referrer inválido */ }
  // Con UTM, el servidor arma el origen a partir de ellos.
  return { ...utm, source: Object.values(utm).some(Boolean) ? '' : source || location.pathname };
}

export default function Contacto() {
  const { serv, plan, msg, alterna, setPlan, setMsg } = usePedido();
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'enviado' | 'error'>('listo');
  const [error, setError] = useState('');
  const [falta, setFalta] = useState<Falta>({});
  const [donde, setDonde] = useState('');
  const form = useRef<HTMLFormElement>(null);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === 'enviando') return;
    const d = new FormData(e.currentTarget);
    const nombre = String(d.get('nombre') ?? '').trim();
    const contacto = String(d.get('contacto') ?? '').trim();
    const f: Falta = {};
    if (nombre.length < 2) f.nombre = 'Escribe tu nombre.';
    if (!esCorreo(contacto) && !esTelefono(contacto)) f.contacto = 'Escribe un número de WhatsApp o un correo, por ejemplo 0412 555 0134.';
    setFalta(f);
    if (f.nombre || f.contacto) {
      form.current?.querySelector<HTMLInputElement>(`[name=${f.nombre ? 'nombre' : 'contacto'}]`)?.focus();
      return;
    }
    setEstado('enviando');
    setError('');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nombre,
          ...(esCorreo(contacto) ? { email: contacto } : { phone: contacto }),
          services: serv.map((i) => SERVICIOS[i].db),
          plan,
          message: msg.trim(),
          _hp: String(d.get('sitio_web') ?? ''),
          ...origen(),
        }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => null))?.error || 'No pudimos enviar tu mensaje.');
      medir('generate_lead', { servicio: serv.map((i) => SERVICIOS[i].id).join(',') || 'sin elegir', plan: plan || undefined });
      setDonde(contacto);
      setEstado('enviado');
    } catch (x) {
      setError(x instanceof TypeError ? 'No hay conexión en este momento.' : (x as Error).message);
      setEstado('error');
    }
  }

  const resumen = [serv.length && `Me interesa: ${serv.map((i) => SERVICIOS[i].nombre).join(', ')}.`, plan && `Plan ${plan}.`, msg].filter(Boolean).join(' ');

  return (
    <section id="contacto" className="contacto fijo">
      <svg className="simbolo gra" viewBox="24 354 152 75" aria-hidden="true"><path d="M24 385 74 364V378L43 391.5 74 405V419L24 398ZM107 354H121L94 429H80ZM176 385 126 364V378L157 391.5 126 405V419L176 398Z" fill="currentColor" /></svg>
      <div className="w dos" data-ver style={{ position: 'relative' }}>
        <div>
          <h2><Pal>Cuéntanos qué quieres mejorar</Pal></h2>
          <p className="ap" style={{ fontSize: 21, marginTop: 20, maxWidth: '24em' }}>Te decimos cuál de los tres servicios conviene primero, o si basta con uno. El diagnóstico es gratis.</p>
        </div>
        <div className="ap hoja">
          {estado === 'enviado' ? (
            <div role="status" style={{ minHeight: 340, display: 'grid', alignContent: 'center', gap: 14, justifyItems: 'start' }}>
              <h3 style={{ fontSize: 32 }}>Mensaje recibido</h3>
              <p>Te escribiremos a <b>{donde}</b>. Si prefieres adelantar algo, escríbenos por WhatsApp.</p>
              <a className="bt ng" href={whatsapp(`Hola, acabo de llenar el formulario de la página. ${resumen}`)}>Abrir WhatsApp</a>
            </div>
          ) : (
            <form ref={form} onSubmit={enviar} noValidate>
              <label className="cp">Tu nombre
                <input name="nombre" autoComplete="name" required maxLength={200} aria-invalid={!!falta.nombre} aria-describedby={falta.nombre ? 'falta-nombre' : undefined} />
                {falta.nombre && <span className="falta" id="falta-nombre">{falta.nombre}</span>}
              </label>
              <label className="cp">WhatsApp o correo
                <input name="contacto" required maxLength={200} aria-invalid={!!falta.contacto} aria-describedby={falta.contacto ? 'falta-contacto' : undefined} />
                {falta.contacto && <span className="falta" id="falta-contacto">{falta.contacto}</span>}
              </label>
              <fieldset>
                <legend style={{ fontWeight: 600, fontSize: 16, paddingBottom: 8 }}>¿Qué necesitas?</legend>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {SERVICIOS.map((s, i) => <button key={s.id} type="button" className="mk" aria-pressed={serv.includes(i)} onClick={() => alterna(i)}>{s.nombre}</button>)}
                </div>
              </fieldset>
              <label className="cp">Qué te frena hoy
                <textarea name="mensaje" rows={3} maxLength={4000} value={msg} onChange={(e) => setMsg(e.target.value)} />
              </label>
              <input name="sitio_web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="oculto" />
              {plan && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, background: '#c3dcff', borderRadius: 18, padding: '5px 18px' }}>
                  <span>Plan de chatbot: <b>{plan}</b></span>
                  <button type="button" onClick={() => setPlan('')} style={{ minHeight: 44, textDecoration: 'underline' }}>Quitar</button>
                </div>
              )}
              {estado === 'error' && (
                <p role="alert" className="falta">{error} Escríbenos por <a href={whatsapp(resumen || 'Hola, quiero un diagnóstico.')}>WhatsApp</a> o a <a href={`mailto:${CORREO}`}>{CORREO}</a>.</p>
              )}
              <button type="submit" className="bt ng" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Pedir diagnóstico gratis'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
