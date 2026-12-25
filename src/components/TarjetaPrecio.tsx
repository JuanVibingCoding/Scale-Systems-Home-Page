import { Pedir } from './Pedido';
import { SERVICIOS } from '@/lib/sitio';

/** Cómo se cobra cada servicio, en el mismo orden que SERVICIOS. */
const COBROS = [
  { cifra: 'Por proyecto', x: 'El precio depende del tipo de página y de lo que deba hacer.', cta: 'Cotizar mi página', r: ['Página de venta, corporativa o tienda en línea', 'Rediseño que conserva lo que ya funciona', 'Apruebas el diseño antes de construir', 'Mantenimiento, si lo quieres'] },
  { cifra: 'Por proyecto', x: 'El precio depende de las herramientas y procesos que conectemos.', cta: 'Cotizar automatización', r: ['Conectamos lo que ya usas', 'Reglas definidas contigo', 'Facturación con la tasa del día', 'Monitoreo y ajustes'] },
  { cifra: 'Según diagnóstico', x: 'El precio depende de cuánto te escriben y de lo que deba hacer el chatbot. El diagnóstico es gratis.', cta: 'Pedir mi diagnóstico', r: ['Entrenado con tu catálogo, precios y políticas', 'Pasa los casos difíciles a tu equipo', 'Le ajustamos el tono contigo', 'Soporte y monitoreo incluidos'] },
];

export default function TarjetaPrecio({ k, titulo = SERVICIOS[k].nombre }: { k: number; titulo?: string }) {
  const c = COBROS[k];
  return (
    <div className={`tl ap fijo precio ${SERVICIOS[k].color}`} aria-live="polite" style={{ '--n': 1 } as React.CSSProperties}>
      <div>
        <h3>{titulo}</h3>
        <p className="cifra" style={{ fontSize: 'clamp(44px, 5.6vw, 76px)', margin: '14px 0 16px' }}>{c.cifra}</p>
        <p style={{ maxWidth: '24em', marginBottom: 22 }}>{c.x}</p>
        <Pedir serv={k} className="bt ng">{c.cta}</Pedir>
      </div>
      <ul className="incluye">{c.r.map((r) => <li key={r}>{r}</li>)}</ul>
    </div>
  );
}
