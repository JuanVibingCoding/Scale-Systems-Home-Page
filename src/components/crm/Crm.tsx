'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { MINUTO, whatsappDe, type Contacto, type Datos } from '@/lib/crm';
import { datosDeEjemplo } from '@/lib/crm-ejemplo';
import Cobro from './Cobro';
import DatosContacto from './DatosContacto';
import Ficha from './Ficha';

type Abierto = { que: 'ficha' | 'editar' | 'cobro'; id: number } | { que: 'nuevo' } | null;
interface Valor {
  datos: Datos; ahora: number;
  /** Cambia los datos. Con aviso, la persona puede deshacerlo. */
  aplica: (nuevos: Datos, aviso?: string) => void;
  abre: (a: Abierto) => void;
  escribe: (p: Contacto, texto: string) => string;
}
const Contexto = createContext<Valor | null>(null);
export function useCrm() {
  const v = useContext(Contexto);
  if (!v) throw new Error('useCrm va dentro de <Crm>');
  return v;
}

const SECCIONES = [['/crm', 'Hoy'], ['/crm/contactos', 'Contactos'], ['/crm/clientes', 'Clientes'], ['/crm/resultados', 'Resultados']];

export default function Crm({ ahora: alEntrar, children }: { ahora: number; children: React.ReactNode }) {
  const [ahora, setAhora] = useState(alEntrar);
  const [datos, setDatos] = useState(() => datosDeEjemplo(alEntrar));
  const [abierto, abre] = useState<Abierto>(null);
  const [aviso, setAviso] = useState<{ texto: string; antes: Datos } | null>(null);
  const ruta = usePathname();

  useEffect(() => {
    const r = setInterval(() => setAhora(Date.now()), MINUTO);
    return () => clearInterval(r);
  }, []);
  useEffect(() => {
    if (!aviso) return;
    const r = setTimeout(() => setAviso(null), 7000);
    return () => clearTimeout(r);
  }, [aviso]);

  const aplica = useCallback((nuevos: Datos, texto?: string) => {
    setAhora(Date.now());
    setDatos(nuevos);
    setAviso(texto ? { texto, antes: datos } : null);
  }, [datos]);
  // Con la gente inventada no se abre WhatsApp: ese número podría ser de alguien.
  const escribe = useCallback((p: Contacto, texto: string) => {
    if (p.ejemplo) return `${p.nombre} es de ejemplo: aquí se abriría WhatsApp`;
    window.open(whatsappDe(p.tel, texto), '_blank', 'noopener');
    return `Abriste WhatsApp con ${p.nombre}`;
  }, []);
  const valor = useMemo(() => ({ datos, ahora, aplica, abre, escribe }), [datos, ahora, aplica, escribe]);

  const persona = abierto && 'id' in abierto ? datos.contactos.find((p) => p.id === abierto.id) : undefined;
  const cliente = persona && datos.clientes.find((k) => k.contacto === persona.id);
  const tostada = (
    <div role="status" className="crm-aviso">
      {aviso && <div><span>{aviso.texto}</span><button type="button" onClick={() => { setDatos(aviso.antes); setAviso(null); }}>Deshacer</button></div>}
    </div>
  );

  return (
    <Contexto.Provider value={valor}>
      <div className="crm">
        <div className="crm-caja">
          <header className="crm-cab">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/scale-systems-claro.webp" alt="Scale Systems" width={618} height={73} />
            <nav aria-label="Secciones">
              {SECCIONES.map(([a, n]) => <Link key={a} href={a} aria-current={ruta === a ? 'page' : undefined} onClick={() => setAviso(null)}>{n}</Link>)}
            </nav>
            <button type="button" className="crm-bt vd" onClick={() => abre({ que: 'nuevo' })}>Agregar contacto</button>
          </header>
          <p className="crm-ej">Datos de ejemplo. Todavía no se guarda nada: al recargar, todo vuelve al principio.</p>
          <main>{children}</main>
        </div>
        {abierto ? (
          <Panel key={JSON.stringify(abierto)} cierra={() => abre(null)} pie={tostada}>
            {abierto.que === 'nuevo' && <DatosContacto />}
            {abierto.que === 'editar' && persona && <DatosContacto persona={persona} />}
            {abierto.que === 'ficha' && persona && <Ficha persona={persona} />}
            {abierto.que === 'cobro' && persona && cliente && <Cobro persona={persona} cliente={cliente} />}
          </Panel>
        ) : tostada}
      </div>
    </Contexto.Provider>
  );
}

function Panel({ cierra, pie, children }: { cierra: () => void; pie: React.ReactNode; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog ref={ref} className="crm-panel" aria-labelledby="crm-titulo" onCancel={(e) => { e.preventDefault(); cierra(); }} onClick={(e) => { if (e.target === e.currentTarget) cierra(); }}>
      <div className="crm-dentro">
        <button type="button" className="crm-cierra" onClick={cierra}>Cerrar</button>
        {children}
      </div>
      {pie}
    </dialog>
  );
}
