'use client';

import { useEffect, useRef } from 'react';

/** true si la persona pidió menos movimiento en su equipo. */
export const sinMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Prepara una animación y la lanza una sola vez cuando el elemento entra en pantalla.
 * El HTML del servidor trae siempre el estado final, así Google y quien no usa JavaScript lo ven completo.
 */
export function useEscena<T extends HTMLElement>(prepara: () => void, entra: () => void) {
  const ref = useRef<T>(null);
  const fn = useRef({ prepara, entra });
  fn.current = { prepara, entra };

  useEffect(() => {
    if (!ref.current || sinMovimiento()) return;
    fn.current.prepara();
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      fn.current.entra();
    }, { rootMargin: '0px 0px -25% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return ref;
}
