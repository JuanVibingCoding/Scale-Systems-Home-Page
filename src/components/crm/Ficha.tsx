'use client';

import { useState } from 'react';
import { CLIENTE, DIAGNOSTICO, EQUIPO, ETAPAS, POR_CANAL, SERVICIOS_CRM, aCampo, cambiaContacto, cuando, deCampo, dia, enDias, mueve, type Contacto } from '@/lib/crm';
import { useCrm } from './Crm';
import Opciones from './Opciones';

export default function Ficha({ persona: p }: { persona: Contacto }) {
  const { datos, ahora, aplica, abre, escribe } = useCrm();
  const [nota, setNota] = useState('');
  const cambia = (c: Partial<Contacto>) => aplica(cambiaContacto(datos, p.id, c));
  const faltan = p.volver && dia(p.volver) - dia(ahora);
  return (
    <>
      <div className={`crm-quien s-${p.servicio}`}>
        <p><b>{SERVICIOS_CRM[p.servicio]}, llegó por {POR_CANAL[p.canal]}</b></p>
        <h2 id="crm-titulo">{p.nombre}</h2>
        <p>{[p.negocio, p.ciudad].filter(Boolean).join(' en ')}{p.negocio || p.ciudad ? '. ' : ''}{p.problema && `${p.problema}.`}</p>
        <div>
          <button type="button" className="crm-bt vd" onClick={() => aplica(cambiaContacto(datos, p.id, { ultimo: ahora }), escribe(p, `Hola ${p.nombre.split(' ')[0]}, te escribo de Scale Systems. `))}>Escribir por WhatsApp</button>
          <b>{p.tel}</b>
          <button type="button" className="crm-lk" onClick={() => abre({ que: 'editar', id: p.id })}>Cambiar datos</button>
        </div>
      </div>
      <div className="crm-cuerpo">
        <Opciones titulo="Etapa" valor={p.etapa} lista={ETAPAS.map((n, i) => [i, n] as const)} elige={(i) => { if (i !== p.etapa) aplica(mueve(datos, p.id, i, ahora), `${p.nombre} pasó a ${ETAPAS[i]}`); }} />
        {p.etapa === CLIENTE && <div><button type="button" className="crm-bt" onClick={() => abre({ que: 'cobro', id: p.id })}>Ver su proyecto y cobro</button></div>}
        {(p.etapa === DIAGNOSTICO || p.reunion) && <label className="crm-campo">Reunión<input type="datetime-local" value={aCampo(p.reunion, true)} onChange={(e) => cambia({ reunion: deCampo(e.target.value) })} /></label>}
        <div className="crm-par">
          <div className="crm-grupo">
            <Opciones titulo="Volver a escribirle" valor={faltan} lista={[[1, 'Mañana'], [3, 'En 3 días'], [7, 'En una semana']]} elige={(n) => cambia({ volver: n === faltan ? undefined : enDias(ahora, n) })} />
            {p.volver && <p className="crm-t2">Te lo recuerda {cuando(p.volver, ahora)}. <button type="button" className="crm-lk" onClick={() => cambia({ volver: undefined })}>Quitar</button></p>}
          </div>
          <Opciones titulo="Lo atiende" valor={p.quien} lista={EQUIPO.map((n) => [n, n] as const)} elige={(quien) => cambia({ quien })} />
        </div>
        {p.charla.length > 0 && (
          <div className="crm-grupo">
            <h3>Lo que habló con el asistente</h3>
            <div className="crm-charla">{p.charla.map((m, i) => <p key={i} data-de={m.de}><span className="oculto">{m.de === 'persona' ? `${p.nombre}: ` : 'Asistente: '}</span>{m.texto}</p>)}</div>
          </div>
        )}
        <div className="crm-grupo">
          <h3>Notas</h3>
          {p.notas.map((n, i) => <p key={i} className="crm-nota">{n}</p>)}
          <form onSubmit={(e) => { e.preventDefault(); if (nota.trim()) { cambia({ notas: [...p.notas, nota.trim()] }); setNota(''); } }}>
            <input aria-label="Nueva nota" placeholder="Escribe una nota" value={nota} onChange={(e) => setNota(e.target.value)} />
            <button type="submit" className="crm-bt ng">Anotar</button>
          </form>
        </div>
      </div>
    </>
  );
}
