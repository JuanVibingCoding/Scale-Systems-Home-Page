import { Fragment } from 'react';

/** Parte un título en palabras para que entren una a una. `corte` = palabra tras la que salta de línea. */
export default function Pal({ children, corte }: { children: string; corte?: string }) {
  return children.split(' ').map((p, i) => (
    <Fragment key={i}>
      <span className="pal" style={{ '--n': i } as React.CSSProperties}>{p}</span>{' '}
      {corte && p.endsWith(corte) && <br />}
    </Fragment>
  ));
}
