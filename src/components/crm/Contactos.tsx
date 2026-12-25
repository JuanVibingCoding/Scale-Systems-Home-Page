'use client';

import { useState } from 'react';
import { DIAGNOSTICO, ETAPAS, PERDIDO, SERVICIOS_CRM, cuando, hace, hora, mueve, type Contacto, type Servicio } from '@/lib/crm';
import { useCrm } from './Crm';
import Opciones from './Opciones';

const FILTROS: [Servicio | '', string][] = [['', 'Todos'], ...(Object.entries(SERVICIOS_CRM) as [Servicio, string][])];
const limpia = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Contactos() {
  const { datos, ahora, aplica } = useCrm();
  const [servicio, setServicio] = useState<Servicio | ''>('');
  const [busca, setBusca] = useState('');
  const [encima, setEncima] = useState(-1);
  const [perdidos, setPerdidos] = useState(false);

  const q = limpia(busca.trim());
  const ven = datos.contactos.filter((p) => (!servicio || p.servicio === servicio) && limpia(`${p.nombre} ${p.negocio} ${p.ciudad} ${p.problema} ${p.tel}`).includes(q));
  const activos = ven.filter((p) => p.etapa !== PERDIDO), fuera = ven.filter((p) => p.etapa === PERDIDO);
  const suelta = (id: number, etapa: number) => {
    setEncima(-1);
    const p = datos.contactos.find((x) => x.id === id);
    if (p && p.etapa !== etapa) aplica(mueve(datos, id, etapa, ahora), `${p.nombre} pasó a ${ETAPAS[etapa]}`);
  };

  return (
    <div className="crm-pila">
      <div className="crm-tope">
        <h1>{activos.length} {activos.length === 1 ? 'contacto' : 'contactos'}</h1>
        <label>Buscar<input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} /></label>
      </div>
      <Opciones titulo="Filtrar por servicio" visible={false} valor={servicio} lista={FILTROS} elige={setServicio} />
      <div className="crm-cols" tabIndex={0} role="group" aria-label="Etapas">
        {ETAPAS.slice(0, PERDIDO).map((n, i) => {
          const gente = activos.filter((p) => p.etapa === i);
          return (
            <section key={n} aria-label={n} data-encima={encima === i || undefined} onDragOver={(e) => { e.preventDefault(); setEncima(i); }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setEncima(-1); }} onDrop={(e) => { e.preventDefault(); suelta(Number(e.dataTransfer.getData('text/plain')), i); }}>
              <h2>{n}<span>{gente.length}</span></h2>
              {gente.map((p) => <Tarjeta key={p.id} persona={p} />)}
              {!gente.length && <p className="crm-t2">Nadie en esta etapa.</p>}
            </section>
          );
        })}
      </div>
      <p className="crm-t2"><span className="crm-raton">Arrastra a la persona para cambiarla de etapa, o hazlo desde su ficha.</span><span className="crm-dedo">Toca a la persona para cambiarla de etapa.</span></p>
      {fuera.length > 0 && (
        <div className="crm-grupo">
          <div><button type="button" className="crm-op" aria-expanded={perdidos} onClick={() => setPerdidos(!perdidos)}>{perdidos ? 'Ocultar perdidos' : `Ver perdidos (${fuera.length})`}</button></div>
          {perdidos && <div className="crm-fuera">{fuera.map((p) => <Tarjeta key={p.id} persona={p} />)}</div>}
        </div>
      )}
    </div>
  );
}

function Tarjeta({ persona: p }: { persona: Contacto }) {
  const { ahora, abre } = useCrm();
  const cuandoFue = p.etapa === DIAGNOSTICO && p.reunion && p.reunion > ahora ? `${cuando(p.reunion, ahora)}, ${hora(p.reunion)}` : hace(p.ultimo, ahora);
  return (
    <button type="button" className={`crm-tar s-${p.servicio}`} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', String(p.id))} onClick={() => abre({ que: 'ficha', id: p.id })}>
      <b>{p.nombre}</b>
      <span>{[p.negocio, p.ciudad].filter(Boolean).join(', ')}</span>
      <span className="crm-pro">{p.problema || 'Falta saber qué necesita'}</span>
      <span className="crm-linea"><span>{SERVICIOS_CRM[p.servicio]}</span><span>{cuandoFue}</span></span>
    </button>
  );
}
