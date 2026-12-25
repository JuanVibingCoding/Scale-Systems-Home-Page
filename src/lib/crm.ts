/*
  Reglas del CRM: qué hay que hacer hoy, etapas, cobros y resultados.
  Todo es calculado a partir de los datos, sin guardar nada: cuando haya base de
  datos, solo cambia de dónde salen y adónde van los `Datos`.
*/

export const SERVICIOS_CRM = { web: 'Diseño web', auto: 'Automatización', bot: 'Chatbot', medida: 'A la medida' } as const;
export type Servicio = keyof typeof SERVICIOS_CRM;
export const ETAPAS = ['Nuevo', 'Conversando', 'Diagnóstico', 'Propuesta', 'Cliente', 'Perdido'] as const;
export const NUEVO = 0, CONVERSANDO = 1, DIAGNOSTICO = 2, PROPUESTA = 3, CLIENTE = 4, PERDIDO = 5;
export const CANALES = ['Asistente', 'Formulario', 'WhatsApp', 'Recomendado'] as const;
export type Canal = (typeof CANALES)[number];
export const POR_CANAL: Record<Canal, string> = { Asistente: 'el asistente', Formulario: 'el formulario', WhatsApp: 'WhatsApp', Recomendado: 'recomendación' };
export const FORMAS = ['Transferencia', 'Pago móvil', 'Binance'] as const;
export const PASOS = ['Diagnóstico', 'Diseño', 'Construcción', 'Entregado'] as const;
export const EQUIPO = ['Tú', 'Tu socio'] as const;

export interface Contacto {
  id: number; nombre: string; tel: string; negocio: string; ciudad: string; problema: string;
  servicio: Servicio; canal: Canal; etapa: number; quien: string;
  creado: number;
  /** Última vez que le escribimos o que cambió de etapa. */
  ultimo: number;
  /** Día en que toca volver a escribirle. */
  volver?: number;
  reunion?: number;
  /** La reunión que ya se le confirmó: si cambia la fecha, hay que confirmarla otra vez. */
  confirmada?: number;
  /** No molestar con esta persona hasta esta fecha. */
  pausa?: number;
  charla: { de: 'persona' | 'asistente'; texto: string }[];
  notas: string[];
  /** Persona inventada: nunca se abre WhatsApp con su número. */
  ejemplo?: boolean;
}
export interface Pago { fecha: number; monto: number; forma: string }
export interface Cliente { contacto: number; paso: number; monto: number; mensual: boolean; vence?: number; avisado?: number; pagos: Pago[] }
export interface Datos { contactos: Contacto[]; clientes: Cliente[]; escritos: number }

// ── Fechas, siempre en hora de Venezuela (UTC-4, sin cambio de horario) ──
export const MINUTO = 60_000, HORA = 60 * MINUTO, DIA = 24 * HORA;
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const local = (t: number) => new Date(t - 4 * HORA);
export const dia = (t: number) => Math.floor((t - 4 * HORA) / DIA);
/** El mediodía de dentro de `n` días. */
export const enDias = (ahora: number, n: number) => (dia(ahora) + n) * DIA + 16 * HORA;
const mes = (t: number) => local(t).getUTCFullYear() * 12 + local(t).getUTCMonth();
const veces = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export function hace(t: number, ahora: number) {
  const d = Math.max(0, ahora - t);
  if (d < MINUTO) return 'ahora';
  if (d < HORA) return `hace ${Math.floor(d / MINUTO)} min`;
  if (d < DIA) return `hace ${veces(Math.floor(d / HORA), 'hora', 'horas')}`;
  if (d < 30 * DIA) return `hace ${veces(Math.floor(d / DIA), 'día', 'días')}`;
  return `hace ${veces(Math.floor(d / (30 * DIA)), 'mes', 'meses')}`;
}
export const fecha = (t: number) => `${local(t).getUTCDate()} de ${MESES[local(t).getUTCMonth()]}`;
export function hora(t: number) {
  const h = local(t).getUTCHours(), m = String(local(t).getUTCMinutes()).padStart(2, '0');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'a. m.' : 'p. m.'}`;
}
export function cuando(t: number, ahora: number) {
  const n = dia(t) - dia(ahora);
  return n === 0 ? 'hoy' : n === 1 ? 'mañana' : n > 1 && n < 7 ? `en ${n} días` : `el ${fecha(t)}`;
}
/** Valores para los campos de fecha del navegador, y de vuelta. */
export const aCampo = (t: number | undefined, conHora = false) => (t ? local(t).toISOString().slice(0, conHora ? 16 : 10) : '');
export const deCampo = (v: string) => (v ? Date.parse(v.includes('T') ? `${v}:00-04:00` : `${v}T12:00:00-04:00`) : undefined);
export function mesSiguiente(t: number) {
  const f = local(t), dias = new Date(Date.UTC(f.getUTCFullYear(), f.getUTCMonth() + 2, 0)).getUTCDate();
  return Date.UTC(f.getUTCFullYear(), f.getUTCMonth() + 1, Math.min(f.getUTCDate(), dias), 16);
}

// ── Cobros ──
/** 1491 → $1.491, 97.5 → $97,50 */
export function plata(n: number) {
  const [entero, decimales] = n.toFixed(2).split('.');
  return `$${entero.replace(/\B(?=(\d{3})+$)/g, '.')}${decimales === '00' ? '' : `,${decimales}`}`;
}
export const pagoDelMes = (k: Cliente, ahora: number) => k.pagos.findLast((p) => mes(p.fecha) === mes(ahora));
/** Un proyecto se paga una vez; una mensualidad, una vez cada mes. */
export const debe = (k: Cliente, ahora: number) => (k.mensual ? !pagoDelMes(k, ahora) : !k.pagos.length);
export function cuentas(clientes: Cliente[], ahora: number) {
  const entro = clientes.flatMap((k) => k.pagos).filter((p) => mes(p.fecha) === mes(ahora)).reduce((a, p) => a + p.monto, 0);
  const falta = clientes.filter((k) => debe(k, ahora)).reduce((a, k) => a + k.monto, 0);
  return { entro, falta, total: entro + falta };
}
export const textoCobro = (k: Cliente, ahora: number) =>
  !k.monto ? 'Falta el monto' : !k.vence ? 'Sin fecha' : dia(k.vence) < dia(ahora) ? `Venció ${dia(ahora) - dia(k.vence) === 1 ? 'ayer' : `el ${fecha(k.vence)}`}` : `Vence ${cuando(k.vence, ahora)}`;

// ── Lo que toca hoy ──
export interface Tarea { id: string; tipo: 'responder' | 'cobrar' | 'preguntar' | 'volver' | 'confirmar'; persona: Contacto; titulo: string; razon: string; mensaje: string }

export function tareasDe({ contactos, clientes }: Datos, ahora: number): Tarea[] {
  const hoy = dia(ahora);
  const salida: { orden: number; tarea: Tarea }[] = [];
  for (const p of contactos) {
    if (p.etapa === PERDIDO || (p.pausa && dia(p.pausa) > hoy)) continue;
    const de = p.nombre.split(' ')[0];
    const negocio = p.negocio && ` de tu ${p.negocio[0].toLowerCase()}${p.negocio.slice(1)}`;
    const pon = (orden: number, tipo: Tarea['tipo'], verbo: string, razon: string, mensaje: string) =>
      salida.push({ orden, tarea: { id: `${tipo}-${p.id}`, tipo, persona: p, titulo: `${verbo} ${p.nombre}`, razon, mensaje } });

    if (p.etapa === NUEVO) {
      const solo = p.canal === 'Asistente' || p.canal === 'Formulario';
      pon(0, 'responder', 'Responde a', `${solo ? 'Dejó sus datos' : 'Lo agregaste'} ${hace(p.creado, ahora)}`,
        solo ? `Hola ${de}, te escribo de Scale Systems por lo que nos contaste${negocio}. ¿Te parece si lo vemos en una llamada corta? Dime qué día y a qué hora te queda bien.`
          : `Hola ${de}, te escribo de Scale Systems. Cuéntame un poco más de lo que necesitas y vemos cómo ayudarte.`);
      continue;
    }
    const k = clientes.find((x) => x.contacto === p.id);
    if (k && k.monto && k.vence && debe(k, ahora) && dia(k.vence) - hoy <= 1 && (!k.avisado || hoy - dia(k.avisado) >= 2)) {
      const vencido = dia(k.vence) < hoy, que = k.mensual ? 'la mensualidad' : 'el pago';
      pon(1, 'cobrar', 'Cóbrale a', `${k.mensual ? 'Su mensualidad' : 'Su pago'} de ${plata(k.monto)} ${textoCobro(k, ahora).toLowerCase()}`,
        `Hola ${de}, ${vencido ? `el ${fecha(k.vence)} venció` : `${cuando(k.vence, ahora)} vence`} ${que} de tu ${p.servicio === 'bot' ? 'chatbot' : 'proyecto'}, ${plata(k.monto)}. Puedes pagar por transferencia, pago móvil o Binance. ¿Te paso los datos?`);
    }
    const falta = p.reunion ? dia(p.reunion) - hoy : -1;
    if (p.reunion && p.reunion > ahora && falta <= 1 && p.confirmada !== p.reunion)
      pon(falta ? 4 : 0, 'confirmar', 'Confirma con', `Reunión ${cuando(p.reunion, ahora)} a las ${hora(p.reunion)}`, `Hola ${de}, te confirmo nuestra reunión de ${cuando(p.reunion, ahora)} a las ${hora(p.reunion)}. ¿Seguimos en pie?`);
    if (p.volver) {
      if (dia(p.volver) <= hoy) pon(2, 'volver', 'Vuelve a escribirle a', dia(p.volver) === hoy ? 'Lo dejaste anotado para hoy' : `Lo dejaste anotado para el ${fecha(p.volver)}`, `Hola ${de}, ¿cómo vas? Quería saber si seguimos con lo que hablamos${negocio}.`);
    } else if (p.etapa === PROPUESTA && hoy - dia(p.ultimo) >= 3)
      pon(3, 'preguntar', 'Pregúntale a', `Tiene la propuesta desde ${hace(p.ultimo, ahora)}`, `Hola ${de}, ¿pudiste ver la propuesta? Si algo no quedó claro, lo revisamos juntos.`);
  }
  return salida.sort((a, b) => a.orden - b.orden || a.tarea.persona.creado - b.tarea.persona.creado).map((x) => x.tarea);
}

// ── Cambios: reciben los datos y devuelven otros, para poder deshacer ──
const edita = <T,>(xs: T[], es: (x: T) => boolean, c: Partial<T>) => xs.map((x) => (es(x) ? { ...x, ...c } : x));
export const cambiaContacto = (d: Datos, id: number, c: Partial<Contacto>): Datos => ({ ...d, contactos: edita(d.contactos, (p) => p.id === id, c) });
export const cambiaCliente = (d: Datos, id: number, c: Partial<Cliente>): Datos => ({ ...d, clientes: edita(d.clientes, (k) => k.contacto === id, c) });

export function mueve(d: Datos, id: number, etapa: number, ahora: number): Datos {
  const p = d.contactos.find((x) => x.id === id);
  if (!p || p.etapa === etapa) return d;
  const n = cambiaContacto(d, id, { etapa, ultimo: ahora, volver: undefined, pausa: undefined });
  const ya = d.clientes.some((k) => k.contacto === id);
  if (etapa === CLIENTE && !ya) return { ...n, clientes: [...d.clientes, { contacto: id, paso: 0, monto: 0, mensual: p.servicio === 'bot', pagos: [] }] };
  // Si fue un error y todavía no ha pagado nada, sale de Clientes.
  if (etapa !== CLIENTE) return { ...n, clientes: d.clientes.filter((k) => k.contacto !== id || k.pagos.length) };
  return n;
}

export function escrito(d: Datos, t: Tarea, ahora: number): Datos {
  const p = t.persona;
  let n = cambiaContacto(d, p.id, { ultimo: ahora, etapa: p.etapa === NUEVO ? CONVERSANDO : p.etapa, ...(t.tipo === 'volver' && { volver: undefined }), ...(t.tipo === 'confirmar' && { confirmada: p.reunion }) });
  if (t.tipo === 'cobrar') n = cambiaCliente(n, p.id, { avisado: ahora });
  return { ...n, escritos: d.escritos + 1 };
}

export function registraPago(d: Datos, id: number, forma: string, ahora: number): Datos {
  const k = d.clientes.find((x) => x.contacto === id);
  if (!k || !k.monto) return d;
  return cambiaCliente(d, id, { pagos: [...k.pagos, { fecha: ahora, monto: k.monto, forma }], vence: k.mensual ? mesSiguiente(k.vence ?? ahora) : undefined, avisado: undefined });
}

export const resultados = (contactos: Contacto[]) =>
  CANALES.map((canal) => {
    const g = contactos.filter((p) => p.canal === canal);
    return { canal, total: g.length, propuesta: g.filter((p) => p.etapa === PROPUESTA || p.etapa === CLIENTE).length, clientes: g.filter((p) => p.etapa === CLIENTE).length };
  });

/** Enlace de WhatsApp a un número escrito como se escribe en Venezuela (0412…) o con su código de país. */
export function whatsappDe(tel: string, texto: string) {
  const n = tel.replace(/\D/g, '');
  const e164 = n.startsWith('00') ? n.slice(2) : n.startsWith('0') ? `58${n.slice(1)}` : n.length === 10 && n.startsWith('4') ? `58${n}` : n;
  return `https://wa.me/${e164}?text=${encodeURIComponent(texto)}`;
}
