'use client';

import { POR_CANAL, resultados } from '@/lib/crm';
import { useCrm } from './Crm';

export default function Resultados() {
  const filas = resultados(useCrm().datos.contactos);
  const max = Math.max(1, ...filas.map((f) => f.total));
  const mas = filas.reduce((a, b) => (b.total > a.total ? b : a)), mejor = filas.reduce((a, b) => (b.clientes > a.clientes ? b : a));
  const titulo = !mejor.clientes ? 'Todavía no hay clientes' : mejor.canal === mas.canal || mejor.total === mas.total ? `Por ${POR_CANAL[mejor.canal]} te llegan más clientes` : `Por ${POR_CANAL[mas.canal]} llega más gente, por ${POR_CANAL[mejor.canal]} más clientes`;
  return (
    <div className="crm-pila">
      <section className="crm-gr crm-res">
        <h1>{titulo}</h1>
        <p>Con esto decides dónde poner el dinero de la publicidad: no gana el canal que trae más gente, sino el que trae más clientes.</p>
      </section>
      <section className="crm-gr crm-hoja">
        <table>
          <thead><tr>{['Por dónde llegó', 'Contactos', 'Con propuesta', 'Clientes'].map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.canal}>
                <th scope="row" className="an">{f.canal}</th>
                <td className="an"><div className="crm-cant"><b className="crm-num">{f.total}</b><span className="crm-barra cl" aria-hidden="true"><i style={{ width: `${(f.total / max) * 100}%` }} /></span></div></td>
                <td data-t="Con propuesta"><b className="crm-num">{f.propuesta}</b></td>
                <td data-t="Clientes"><b className="crm-num">{f.clientes}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
