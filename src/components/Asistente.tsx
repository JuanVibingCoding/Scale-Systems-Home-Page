'use client';

import { useEffect, useRef } from 'react';
import Charla from './Charla';

/** El asistente en una ventana, para las páginas que no lo tienen incrustado. */
export default function Asistente({ alCerrar }: { alCerrar: () => void }) {
  const cerrar = useRef(alCerrar);
  cerrar.current = alCerrar;

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') cerrar.current(); };
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('keydown', tecla); antes?.focus?.(); };
  }, []);

  return <div className="asis" role="dialog" aria-label="Asistente de Scale Systems"><Charla enfoca alCerrar={alCerrar} /></div>;
}
