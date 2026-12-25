'use client';

import { useId, useRef, useState } from 'react';
import { marcaEnviado, useCharla } from '@/lib/charla';
import { resumenDe } from '@/lib/charla-tipos';
import { enviaLead, esTelefono, revisa, type Falta } from '@/lib/lead';
import { medir } from '@/lib/medir';
import { SERVICIOS, whatsapp } from '@/lib/sitio';

/** Nombre y WhatsApp sin salir del chat. Lo envía la página, no el modelo: así el asistente nunca promete algo que no pasó. */
export default function DejaDatos() {
  const { mensajes, ficha } = useCharla();
  const [falta, setFalta] = useState<Falta>({});
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const id = useId();
  const suyos = mensajes.filter((m) => m.de === 'persona').map((m) => m.texto).join('\n');
  // Si ya escribió su número o su correo en la conversación, no se lo volvemos a pedir.
  const yaDicho = suyos.match(/[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}/i)?.[0] ?? suyos.match(/\+?\d[\d\s().-]{8,18}\d/g)?.map((x) => x.trim()).filter((x) => esTelefono(x) && x.replace(/\D/g, '').length >= 10).at(-1) ?? '';

  async function manda(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const d = new FormData(e.currentTarget);
    const nombre = String(d.get('nombre') ?? '').trim(), contacto = String(d.get('contacto') ?? '').trim();
    const f = revisa(nombre, contacto);
    setFalta(f);
    if (f.nombre || f.contacto) { form.current?.querySelector<HTMLInputElement>(`[name=${f.nombre ? 'nombre' : 'contacto'}]`)?.focus(); return; }
    setEnviando(true); setError('');
    const charla = mensajes.map((m) => `${m.de === 'persona' ? 'Persona' : 'Asistente'}: ${m.texto}`).join('\n');
    const i = SERVICIOS.findIndex((s) => s.id === ficha.servicio);
    try {
      await enviaLead({ nombre, contacto, servicios: i < 0 ? [] : [i], mensaje: `Llegó por el asistente de la página.\n${resumenDe(ficha)}\n\nConversación:\n${charla.length > 4000 ? `…${charla.slice(-4000)}` : charla}`, trampa: String(d.get('sitio_web') ?? '') });
      medir('generate_lead', { servicio: ficha.servicio || 'sin elegir', via: 'asistente' });
      marcaEnviado(contacto);
    } catch (x) {
      setError((x as Error).message);
      setEnviando(false);
    }
  }

  const campo = (nombre: 'nombre' | 'contacto', texto: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label>{texto}
      <input name={nombre} maxLength={200} aria-invalid={!!falta[nombre]} aria-describedby={falta[nombre] ? `${id}-${nombre}` : undefined} {...extra} />
      {falta[nombre] && <span className="falta" id={`${id}-${nombre}`}>{falta[nombre]}</span>}
    </label>
  );
  return (
    <form ref={form} className="deja" onSubmit={manda} noValidate>
      <b>Para que el equipo te escriba, falta este paso</b>
      {campo('nombre', 'Tu nombre', { autoComplete: 'name' })}
      {campo('contacto', 'WhatsApp o correo', { defaultValue: yaDicho })}
      <input name="sitio_web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="oculto" />
      {error && <p role="alert" className="falta">{error} Escríbenos por <a href={whatsapp(`Hola, vengo de hablar con el asistente de la página.\n${resumenDe(ficha)}`)}>WhatsApp</a>.</p>}
      <button type="submit" className="bt ng chico" disabled={enviando}>{enviando ? 'Enviando…' : 'Enviar al equipo'}</button>
      <small>Se envía junto con esta conversación, para que no tengas que repetir nada.</small>
    </form>
  );
}
