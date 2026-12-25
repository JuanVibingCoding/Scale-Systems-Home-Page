export interface Mensaje { de: 'persona' | 'scale'; texto: string }
/** Lo que el asistente va anotando de la persona. */
export interface Ficha { negocio: string; ciudad: string; problema: string; servicio: string }
export const FICHA_VACIA: Ficha = { negocio: '', ciudad: '', problema: '', servicio: '' };
