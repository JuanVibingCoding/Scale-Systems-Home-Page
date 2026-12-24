'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { medir } from '@/lib/medir';

const Asistente = dynamic(() => import('./Asistente'), { ssr: false });

export default function AbrirAsistente({ children, className = 'bt', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button type="button" className={className} style={style} aria-expanded={abierto} onClick={() => { setAbierto(true); medir('abrir_asistente'); }}>{children}</button>
      {abierto && createPortal(<Asistente alCerrar={() => setAbierto(false)} />, document.body)}
    </>
  );
}
