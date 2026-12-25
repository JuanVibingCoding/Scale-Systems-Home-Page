'use client';

import { useSyncExternalStore } from 'react';
import { FICHA_VACIA, type Ficha, type Mensaje } from './charla-tipos';
import { medir } from './medir';

interface Charla {
  mensajes: Mensaje[]; ficha: Ficha; opciones: string[]; espera: boolean; fallo: string; fin: boolean;
  /** Espacio para dejar nombre y WhatsApp: cerrado, abierto o ya enviado. */
  datos: '' | 'pide' | 'enviado'; donde: string;
  /** Lo que firmó el servidor. Se devuelve tal cual en el mensaje siguiente. */
  estado: unknown;
}
const VACIA: Charla = { mensajes: [], ficha: FICHA_VACIA, opciones: [], espera: false, fallo: '', fin: false, datos: '', donde: '', estado: null };

/* Una sola conversación para toda la visita: sigue igual en la portada, en el diálogo y al cambiar de página. */
let actual = VACIA;
const oyentes = new Set<() => void>();
const GUARDA = 'charla-scale';
const pon = (c: Partial<Charla>) => {
  actual = { ...actual, ...c };
  // Solo dura lo que dure la pestaña: recargar no borra la conversación, cerrar sí.
  if (!actual.espera) try { if (actual.mensajes.length) sessionStorage.setItem(GUARDA, JSON.stringify(actual)); else sessionStorage.removeItem(GUARDA); } catch { /* sin almacenamiento */ }
  oyentes.forEach((f) => f());
};
let leida = false;
function recupera() {
  if (leida) return;
  leida = true;
  try {
    const x = JSON.parse(sessionStorage.getItem(GUARDA) ?? 'null');
    if (Array.isArray(x?.mensajes) && x.mensajes.length) pon({ ...VACIA, ...x, espera: false, fallo: '' });
  } catch { /* guardado ilegible */ }
}

export const useCharla = () => useSyncExternalStore((f) => { oyentes.add(f); recupera(); return () => oyentes.delete(f); }, () => actual, () => VACIA);

export const pideDatos = () => { if (actual.datos !== 'enviado') { pon({ datos: 'pide' }); medir('chat_a_formulario'); } };
export const marcaEnviado = (donde: string) => pon({ datos: 'enviado', donde });
export const reinicia = () => { if (!actual.espera) pon(VACIA); };

/** Envía un mensaje. Devuelve false si falló, para que el texto vuelva a la caja. */
export async function envia(texto: string): Promise<boolean> {
  const t = texto.trim();
  if (!t || actual.espera || actual.fin) return true;
  const previos = actual.mensajes;
  if (!previos.length) medir('chat_inicio');
  pon({ mensajes: [...previos, { de: 'persona', texto: t }], opciones: [], espera: true, fallo: '' });
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensaje: t, estado: actual.estado, datos: actual.datos }) });
    const d = await r.json().catch(() => null);
    if (!r.ok || !d?.respuesta) throw new Error(d?.error || 'No pude responder en este momento.');
    pon({ mensajes: [...previos, { de: 'persona', texto: t }, { de: 'scale', texto: d.respuesta }], opciones: d.opciones, ficha: d.estado.ficha, estado: d.estado, fin: d.fin, espera: false, datos: actual.datos || (d.contacto ? 'pide' : '') });
    return true;
  } catch (e) {
    pon({ mensajes: previos, espera: false, fallo: e instanceof TypeError ? 'Se cortó la conexión.' : (e as Error).message });
    return false;
  }
}
