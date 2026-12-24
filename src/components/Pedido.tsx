'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SERVICIOS } from '@/lib/sitio';

/** Lo que la persona va eligiendo por la página llega ya marcado al formulario. */
interface Pedido {
  serv: number[];
  plan: string;
  msg: string;
  lleva: (serv: number, plan?: string, msg?: string) => void;
  alterna: (serv: number) => void;
  setPlan: (p: string) => void;
  setMsg: (m: string) => void;
}

const Ctx = createContext<Pedido | null>(null);

export function usePedido() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePedido necesita PedidoProvider');
  return c;
}

export function PedidoProvider({ children }: { children: React.ReactNode }) {
  const [serv, setServ] = useState<number[]>([]);
  const [plan, setPlan] = useState('');
  const [msg, setMsg] = useState('');
  const ruta = usePathname();

  useEffect(() => {
    const i = SERVICIOS.findIndex((s) => ruta === `/servicio/${s.id}`);
    if (i >= 0) setServ((x) => (x.length ? x : [i]));
  }, [ruta]);

  const lleva = useCallback((i: number, p?: string, m?: string) => {
    if (i >= 0) setServ((x) => (x.includes(i) ? x : [...x, i]));
    if (p) setPlan(p);
    if (m) setMsg((x) => x || m);
  }, []);

  const alterna = useCallback((i: number) => {
    setServ((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i]));
    if (i === 2) setPlan('');
  }, []);

  const valor = useMemo(() => ({ serv, plan, msg, lleva, alterna, setPlan, setMsg }), [serv, plan, msg, lleva, alterna]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

/** Enlace al formulario que deja elegido un servicio o un plan. */
export function Pedir({ serv, plan, className = 'bt', children }: { serv: number; plan?: string; className?: string; children: React.ReactNode }) {
  const { lleva } = usePedido();
  return <a className={className} href="#contacto" onClick={() => lleva(serv, plan)}>{children}</a>;
}
