/* Piezas visuales que se repiten: navegador, chat, flujo e iconos. Son ejemplos ilustrativos. */
/* eslint-disable @next/next/no-img-element */

const ICONOS = {
  mensaje: 'M4 4h16v12H11l-5 4v-4H4Z',
  agenda: 'M4 5h16v16H4ZM4 10h16M8.5 3v4M15.5 3v4',
  aviso: 'M6 17V11a6 6 0 0 1 12 0v6l2 1H4ZM10 21h4',
  pedido: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M17.4 6.6v.01',
  inventario: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5ZM3 7.5l9 4.5 9-4.5M12 12v9',
  factura: 'M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21ZM9 8h6M9 12h6',
  cliente: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c.5-4 3.5-6 8-6s7.5 2 8 6',
};

export function Icono({ de }: { de: keyof typeof ICONOS }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONOS[de]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Navegador({ url, titulo, boton, fondo, tinta, children }: { url: string; titulo: string; boton: string; fondo: string; tinta: string; children: React.ReactNode }) {
  return (
    <div className="nav-pz" style={{ background: fondo }}>
      <div className="bar"><i /><i /><i /><span>{url}</span></div>
      <div className="cuerpo">
        <div className="txt" style={{ color: tinta }}><b>{titulo}</b><span style={{ background: tinta }}>{boton}</span></div>
        <div className="foto">{children}</div>
      </div>
    </div>
  );
}

export function PaginaBlusa({ children }: { children?: React.ReactNode }) {
  return (
    <Navegador url="boutiquealma.com" titulo="La blusa que siempre vuelve" boton="Pedir la mía" fondo="#efeae0" tinta="#2b211a">
      {children ?? <img src="/inicio/modelo.webp" alt="Mujer con una blusa de lino color crema sobre fondo azul cobalto" width={800} height={960} decoding="async" style={{ objectPosition: '50% 12%' }} />}
    </Navegador>
  );
}

export function PaginaCafe() {
  return (
    <Navegador url="cafelaloma.com" titulo="Café tostado cada semana" boton="Comprar" fondo="#efe6d8" tinta="#2b1c12">
      <img src="/inicio/cafe.webp" alt="Bolsa de café negra junto a una taza servida" width={720} height={863} loading="lazy" decoding="async" style={{ objectPosition: '60% 70%' }} />
    </Navegador>
  );
}

export function Chat({ negocio, mensajes }: { negocio: string; mensajes: string[] }) {
  return (
    <div className="chat-pz">
      <div className="wh">{negocio}<small>Responde el chatbot</small></div>
      <div className="ms">{mensajes.map((m, i) => <div key={i} className={`g ${i % 2 ? 's' : 'e'}`}>{m}</div>)}</div>
    </div>
  );
}

export function Flujo({ pasos }: { pasos: [keyof typeof ICONOS, string, string][] }) {
  return (
    <div className="flujo">
      {pasos.map(([i, t, d]) => <div className="fj" key={t}><span><Icono de={i} /></span><b>{t}</b><small>{d}</small></div>)}
    </div>
  );
}

export const FLUJO_PEDIDO: [keyof typeof ICONOS, string, string][] = [
  ['pedido', 'Pedido', 'Llega por Instagram'],
  ['inventario', 'Inventario', 'Descuenta una unidad'],
  ['factura', 'Factura', 'Con la tasa del día'],
  ['cliente', 'Cliente', 'Guardado en tu CRM'],
];

export function Preguntas({ lista, abierta = 0 }: { lista: { q: string; a: string }[]; abierta?: number }) {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {lista.map((f, i) => (
        <details key={f.q} className="fq ap" style={{ '--n': i } as React.CSSProperties} open={i === abierta}>
          <summary>{f.q}<svg width="22" height="22" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
