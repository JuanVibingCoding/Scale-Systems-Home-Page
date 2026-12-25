'use client';

import { useState } from 'react';
import { PASOS, aCampo, cambiaCliente, deCampo, fecha, plata, type Cliente, type Contacto } from '@/lib/crm';
import { useCrm } from './Crm';
import Opciones from './Opciones';

/** El proyecto de un cliente: en qué va, cuánto paga y cuándo. */
export default function Cobro({ persona, cliente: k }: { persona: Contacto; cliente: Cliente }) {
  const { datos, aplica, abre } = useCrm();
  const [paso, setPaso] = useState(k.paso);
  const [mensual, setMensual] = useState(k.mensual);
  return (
    <form className="crm-cuerpo crm-form" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const vence = deCampo(String(f.get('vence') ?? ''));
      aplica(cambiaCliente(datos, persona.id, { paso, mensual, monto: Math.max(0, Math.round(Number(f.get('monto')) * 100) / 100 || 0), vence, avisado: vence === k.vence ? k.avisado : undefined }), `Proyecto de ${persona.nombre} actualizado`);
      abre(null);
    }}>
      <h2 id="crm-titulo">{persona.negocio || persona.nombre}</h2>
      <div><button type="button" className="crm-lk" onClick={() => abre({ que: 'ficha', id: persona.id })}>Ver la ficha de {persona.nombre}</button></div>
      <Opciones titulo="En qué va" valor={paso} lista={PASOS.map((n, i) => [i, n] as const)} elige={setPaso} />
      <Opciones titulo="Cómo paga" valor={mensual} lista={[[true, 'Cada mes'], [false, 'Un solo pago']]} elige={setMensual} />
      <div className="crm-par">
        <label className="crm-campo">Monto en dólares<input name="monto" type="number" min="0" step="0.01" inputMode="decimal" defaultValue={k.monto || ''} /></label>
        <label className="crm-campo">{mensual ? 'Próximo cobro' : 'Fecha del cobro'}<input name="vence" type="date" defaultValue={aCampo(k.vence)} /></label>
      </div>
      <button type="submit" className="crm-bt vd">Listo</button>
      {k.pagos.length > 0 && (
        <div className="crm-grupo">
          <h3>Pagos</h3>
          {k.pagos.toReversed().map((p) => <p key={p.fecha} className="crm-nota"><b>{plata(p.monto)}</b>, {fecha(p.fecha)}, {p.forma}</p>)}
        </div>
      )}
    </form>
  );
}
