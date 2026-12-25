'use client';

import { pideDatos, useCharla } from '@/lib/charla';
import { resumenDe } from '@/lib/charla-tipos';

/** Abre dentro del chat el espacio para dejar nombre y WhatsApp. Sin nada anotado, no muestra nada. */
export default function EnviarFicha({ className = 'bt ng' }: { className?: string }) {
  const { ficha, datos } = useCharla();
  if (!resumenDe(ficha) || datos === 'enviado') return null;
  return (
    <button type="button" className={className} onClick={() => { pideDatos(); requestAnimationFrame(() => document.querySelector<HTMLInputElement>('.deja input')?.focus()); }}>Enviar al equipo</button>
  );
}
