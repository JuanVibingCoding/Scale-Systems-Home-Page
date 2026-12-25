'use client';

import { useSyncExternalStore } from 'react';
import { FICHA_VACIA, type Ficha, type Mensaje } from './charla-tipos';
import { medir } from './medir';

interface Charla {
  mensajes: Mensaje[]; ficha: Ficha; opciones: string[]; espera: boolean; fallo: string; fin: boolean;
  /** Lo que firmó el servidor. Se devuelve tal cual en el mensaje siguiente. */
  estado: unknown;
}
const VACIA: Charla = { mensajes: [], ficha: FICHA_VACIA, opciones: [], espera: false, fallo: '', fin: false, estado: null };

/* Una sola conversación para toda la visita: sigue igual en la portada, en el diálogo y al cambiar de página. */
let actual = VACIA;
const oyentes = new Set<() => void>();
const pon = (c: Partial<Charla>) => { actual = { ...actual, ...c }; oyentes.forEach((f) => f()); };

export const useCharla = () => useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => actual, () => VACIA);

export const reinicia = () => { if (!actual.espera) pon(VACIA); };

/** Envía un mensaje. Devuelve false si falló, para que el texto vuelva a la caja. */
export async function envia(texto: string): Promise<boolean> {
  const t = texto.trim();
  if (!t || actual.espera || actual.fin) return true;
  const previos = actual.mensajes;
  if (!previos.length) medir('chat_inicio');
  pon({ mensajes: [...previos, { de: 'persona', texto: t }], opciones: [], espera: true, fallo: '' });
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensaje: t, estado: actual.estado }) });
    const d = await r.json().catch(() => null);
    if (!r.ok || !d?.respuesta) throw new Error(d?.error || 'No pude responder en este momento.');
    pon({ mensajes: [...previos, { de: 'persona', texto: t }, { de: 'scale', texto: d.respuesta }], opciones: d.opciones, ficha: d.estado.ficha, estado: d.estado, fin: d.fin, espera: false });
    return true;
  } catch (e) {
    pon({ mensajes: previos, espera: false, fallo: e instanceof TypeError ? 'Se cortó la conexión.' : (e as Error).message });
    return false;
  }
}
