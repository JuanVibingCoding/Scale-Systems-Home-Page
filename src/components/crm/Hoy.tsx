'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SERVICIOS_CRM, cambiaContacto, enDias, escrito, tareasDe, type Tarea } from '@/lib/crm';
import { useCrm } from './Crm';

export default function Hoy() {
  const { datos, ahora } = useCrm();
  const [primero, setPrimero] = useState('');
  const todas = tareasDe(datos, ahora);
  const actual = todas.find((t) => t.id === primero) ?? todas[0];
  const cola = todas.filter((t) => t !== actual);

  return (
    <div className="crm-hoy">
      {actual ? <Ahora key={actual.id} tarea={actual} /> : (
        <section className="crm-gr crm-aldia">
          <h1>Estás al día</h1>
          <div>
            <p>Nadie espera respuesta y no hay cobros por avisar.</p>
            <Link className="crm-bt ng" href="/crm/contactos">Ver contactos</Link>
          </div>
        </section>
      )}
      <section className="crm-cola">
        <h2>{cola.length ? 'Después' : 'No queda nada más'}</h2>
        {cola.map((t) => (
          <button key={t.id} type="button" className={`crm-tar s-${t.persona.servicio}`} onClick={() => { setPrimero(t.id); window.scrollTo({ top: 0 }); }}>
            <b>{t.titulo}</b>
            <span>{t.razon}</span>
          </button>
        ))}
        <p className="crm-t2">{datos.escritos ? `Ya escribiste a ${datos.escritos} ${datos.escritos === 1 ? 'persona' : 'personas'}.` : cola.length > 0 && 'Ordenado por lo que más urge.'}</p>
      </section>
    </div>
  );
}

function Ahora({ tarea }: { tarea: Tarea }) {
  const { datos, ahora, aplica, abre, escribe } = useCrm();
  const [mensaje, setMensaje] = useState(tarea.mensaje);
  const p = tarea.persona;
  const filas = [['Negocio', [p.negocio, p.ciudad].filter(Boolean).join(', ')], ['Qué le pasa', p.problema], ['Servicio', SERVICIOS_CRM[p.servicio]]].filter(([, v]) => v);
  return (
    <section className={`crm-gr crm-ahora s-${p.servicio}`}>
      <div>
        <h1>{tarea.titulo}</h1>
        <p>{tarea.razon}</p>
      </div>
      <dl>{filas.map(([t, v]) => <div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl>
      <div className="crm-msj">
        <label htmlFor="crm-msj">Mensaje listo, cámbialo si quieres</label>
        <textarea id="crm-msj" rows={3} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
        <div>
          <button type="button" className="crm-bt vd" disabled={!mensaje.trim()} onClick={() => aplica(escrito(datos, tarea, ahora), escribe(p, mensaje))}>Abrir en WhatsApp</button>
          <button type="button" className="crm-bt" onClick={() => abre({ que: 'ficha', id: p.id })}>Ver su ficha</button>
          <button type="button" className="crm-bt" onClick={() => aplica(cambiaContacto(datos, p.id, { pausa: enDias(ahora, 1) }), `${p.nombre} vuelve a salir mañana`)}>Para mañana</button>
        </div>
      </div>
    </section>
  );
}
