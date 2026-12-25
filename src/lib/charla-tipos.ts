import { SERVICIOS } from './sitio';

export interface Mensaje { de: 'persona' | 'scale'; texto: string }
/** Lo que el asistente va anotando de la persona. */
export interface Ficha { negocio: string; ciudad: string; problema: string; servicio: string }
export const FICHA_VACIA: Ficha = { negocio: '', ciudad: '', problema: '', servicio: '' };

/** Apps y sistemas que no entran en los tres servicios: se cotizan después de reunirse. */
export const A_MEDIDA = 'a-medida';
export const nombreServicio = (id: string) => (id === A_MEDIDA ? 'Sistema a la medida' : SERVICIOS.find((s) => s.id === id)?.nombre ?? '');

export const filasDe = (f: Ficha): [string, string][] => [['Negocio', f.negocio], ['Ciudad', f.ciudad], ['Qué le pasa', f.problema], ['Le conviene', nombreServicio(f.servicio)]];
export const resumenDe = (f: Ficha) => filasDe(f).filter(([, v]) => v).map(([t, v]) => `${t}: ${v}`).join('\n');
