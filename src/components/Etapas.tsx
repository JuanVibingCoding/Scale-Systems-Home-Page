import { FORMAS } from './formas';

export default function Etapas({ etapas }: { etapas: [string, string][] }) {
  return (
    <div className="cuatro" style={{ marginTop: 40 }}>
      {etapas.map(([t, d], n) => (
        <div key={n} className="eta ap" style={{ '--n': n } as React.CSSProperties}>
          <svg className="fm" viewBox="-100 -100 200 200" aria-hidden="true">
            <path className="c" d={FORMAS[n][0]} fill={FORMAS[n][1]} />
            <path d={FORMAS[n][2]} fill="none" stroke="#10131f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div><h3>{t}</h3><p className="t2">{d}</p></div>
        </div>
      ))}
    </div>
  );
}
