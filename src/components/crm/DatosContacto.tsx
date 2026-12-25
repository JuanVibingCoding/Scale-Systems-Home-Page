'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CANALES, NUEVO, SERVICIOS_CRM, cambiaContacto, type Canal, type Contacto, type Servicio } from '@/lib/crm';
import { esTelefono } from '@/lib/lead';
import { useCrm } from './Crm';
import Opciones from './Opciones';

/** Agregar a alguien o corregir sus datos. */
export default function DatosContacto({ persona }: { persona?: Contacto }) {
  const { datos, ahora, aplica, abre } = useCrm();
  const router = useRouter();
  const [servicio, setServicio] = useState<Servicio>(persona?.servicio ?? 'bot');
  const [canal, setCanal] = useState<Canal>(persona?.canal ?? 'WhatsApp');
  const [falta, setFalta] = useState<{ nombre?: string; tel?: string }>({});

  const guarda = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k) ?? '').trim();
    const c = { nombre: v('nombre'), tel: v('tel'), negocio: v('negocio'), ciudad: v('ciudad'), problema: v('problema'), servicio, canal };
    const mal = { ...(!c.nombre && { nombre: 'Escribe su nombre.' }), ...(!esTelefono(c.tel) && { tel: 'Escribe su número, por ejemplo 0412 555 0134.' }) };
    setFalta(mal);
    const primero = Object.keys(mal)[0];
    if (primero) return e.currentTarget.querySelector<HTMLInputElement>(`[name=${primero}]`)?.focus();
    if (persona) {
      // Con otro número ya no es la persona inventada.
      aplica(cambiaContacto(datos, persona.id, { ...c, ejemplo: persona.ejemplo && c.tel === persona.tel }), `Datos de ${c.nombre} cambiados`);
      return abre({ que: 'ficha', id: persona.id });
    }
    const id = Math.max(0, ...datos.contactos.map((p) => p.id)) + 1;
    abre(null);
    router.push('/crm/contactos');
    aplica({ ...datos, contactos: [{ id, ...c, etapa: NUEVO, quien: 'Tú', creado: ahora, ultimo: ahora, charla: [], notas: [] }, ...datos.contactos] }, `${c.nombre} quedó en Nuevo`);
  };

  const campo = (name: 'nombre' | 'tel' | 'negocio' | 'ciudad' | 'problema', titulo: string, mas?: React.InputHTMLAttributes<HTMLInputElement>) => {
    const error = name === 'nombre' || name === 'tel' ? falta[name] : undefined;
    return (
      <div className="crm-campo">
        <label htmlFor={`crm-${name}`}>{titulo}</label>
        <input id={`crm-${name}`} name={name} defaultValue={persona?.[name]} autoComplete="off" maxLength={200} aria-invalid={!!error} aria-describedby={error ? `crm-${name}-e` : undefined} {...mas} />
        {error && <p id={`crm-${name}-e`} className="crm-mal">{error}</p>}
      </div>
    );
  };

  return (
    <form className="crm-cuerpo crm-form" noValidate onSubmit={guarda}>
      <h2 id="crm-titulo">{persona ? 'Cambiar datos' : 'Agregar contacto'}</h2>
      {!persona && <p className="crm-t2">Para quien te escribe directo por WhatsApp o llega recomendado.</p>}
      {campo('nombre', 'Nombre', { required: true })}
      {campo('tel', 'WhatsApp', { required: true, type: 'tel', inputMode: 'tel' })}
      {campo('negocio', 'Negocio')}
      {campo('ciudad', 'Ciudad')}
      {campo('problema', 'Qué le pasa')}
      <Opciones titulo="Qué necesita" valor={servicio} lista={Object.entries(SERVICIOS_CRM) as [Servicio, string][]} elige={setServicio} />
      <Opciones titulo="Por dónde llegó" valor={canal} lista={CANALES.filter((c) => persona || c === 'WhatsApp' || c === 'Recomendado').map((c) => [c, c] as const)} elige={setCanal} />
      <button type="submit" className="crm-bt vd">{persona ? 'Listo' : 'Agregar'}</button>
    </form>
  );
}
