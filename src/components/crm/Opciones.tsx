/** Grupo de botones donde se elige uno. */
export default function Opciones<T>({ titulo, visible = true, valor, lista, elige }: { titulo: string; visible?: boolean; valor?: T; lista: (readonly [T, string])[]; elige: (v: T) => void }) {
  return (
    <div className="crm-grupo">
      {visible && <h3>{titulo}</h3>}
      <div role="group" aria-label={titulo} className="crm-ops">
        {lista.map(([v, n]) => <button key={n} type="button" className="crm-op" aria-pressed={v === valor} onClick={() => elige(v)}>{n}</button>)}
      </div>
    </div>
  );
}
