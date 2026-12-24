/** Eventos de Google Analytics. Marca `generate_lead` como conversión en GA4 y Google Ads. */
type Gtag = (tipo: 'event', nombre: string, datos?: Record<string, unknown>) => void;

export function medir(evento: string, datos?: Record<string, unknown>) {
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.('event', evento, datos);
}
