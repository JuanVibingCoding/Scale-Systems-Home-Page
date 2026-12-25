'use client';

import { useState } from 'react';
import { FORMAS, PASOS, SERVICIOS_CRM, cuentas, debe, pagoDelMes, plata, registraPago, textoCobro } from '@/lib/crm';
import { useCrm } from './Crm';

export default function Clientes() {
  const { datos, ahora, aplica, abre } = useCrm();
  const [cobrando, setCobrando] = useState(0);
  const { entro, falta, total } = cuentas(datos.clientes, ahora);
  const texto = total ? `Este mes entraron ${plata(entro)} de ${plata(total)}` : 'Aquí verás lo que entra cada mes.';

  return (
    <div className="crm-pila">
      <section className="crm-gr crm-cobros">
        <h1>{falta ? `Faltan ${plata(falta)} por cobrar` : total ? 'Todo cobrado' : 'Nada por cobrar'}</h1>
        <div className="crm-barra" aria-hidden="true"><i style={{ width: `${total ? (entro / total) * 100 : 0}%` }} /></div>
        <p>{texto}</p>
      </section>
      <section className="crm-gr crm-hoja">
        {!datos.clientes.length ? <p className="crm-t2">Todavía no hay clientes. Cuando muevas a alguien a la etapa Cliente, aparecerá aquí.</p> : (
          <table>
            <thead><tr>{['Cliente', 'Servicio', 'En qué va', 'Monto', 'Cobro'].map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
            <tbody>
              {datos.clientes.map((k) => {
                const p = datos.contactos.find((x) => x.id === k.contacto);
                if (!p) return null;
                const pendiente = debe(k, ahora), ultimo = pagoDelMes(k, ahora) ?? k.pagos.at(-1);
                return (
                  <tr key={k.contacto}>
                    <th scope="row"><button type="button" className="crm-nom" onClick={() => abre({ que: 'cobro', id: p.id })}>{p.negocio || p.nombre}</button><span className="crm-t2">{p.nombre}</span></th>
                    <td><span className={`crm-et s-${p.servicio}`}>{SERVICIOS_CRM[p.servicio]}</span></td>
                    <td><b>{k.mensual && k.paso === PASOS.length - 1 ? 'Funcionando' : PASOS[k.paso]}</b>{k.paso < PASOS.length - 1 && <span className="crm-pasos" aria-hidden="true">{PASOS.map((n, i) => <i key={n} data-si={i <= k.paso || undefined} />)}</span>}</td>
                    <td><b className="crm-num">{k.monto ? plata(k.monto) : 'Sin definir'}</b>{k.monto > 0 && <span className="crm-t2">{k.mensual ? 'al mes' : 'proyecto'}</span>}</td>
                    <td className="an">
                      {!pendiente ? <><b>Pagado</b><span className="crm-t2">{ultimo?.forma}</span></>
                        : cobrando === p.id ? (
                          <div role="group" aria-label={`Cómo pagó ${p.nombre}`} className="crm-ops">
                            {FORMAS.map((f) => <button key={f} type="button" className="crm-op" onClick={() => { setCobrando(0); aplica(registraPago(datos, p.id, f, ahora), `Pago de ${p.nombre} registrado`); }}>{f}</button>)}
                            <button type="button" className="crm-op crm-no" onClick={() => setCobrando(0)}>Cancelar</button>
                          </div>
                        ) : (
                          <div className="crm-debe"><b>{textoCobro(k, ahora)}</b>
                            {k.monto ? <button type="button" className="crm-op" aria-label={`Registrar pago de ${p.nombre}`} onClick={() => setCobrando(p.id)}>Registrar pago</button>
                              : <button type="button" className="crm-op" aria-label={`Poner monto de ${p.nombre}`} onClick={() => abre({ que: 'cobro', id: p.id })}>Poner monto</button>}
                          </div>
                        )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
