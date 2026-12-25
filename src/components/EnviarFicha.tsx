'use client';

import { usePedido } from './Pedido';
import { useCharla } from '@/lib/charla';
import { medir } from '@/lib/medir';
import { SERVICIOS } from '@/lib/sitio';

/** Lleva al formulario lo que el asistente anotó. La persona lo revisa y lo envía. Sin datos, no muestra nada. */
export default function EnviarFicha({ className = 'bt ng', alIr }: { className?: string; alIr?: () => void }) {
  const { ficha } = useCharla();
  const { lleva } = usePedido();
  const resumen = [ficha.negocio && `Negocio: ${ficha.negocio}`, ficha.ciudad && `Ciudad: ${ficha.ciudad}`, ficha.problema && `Qué me pasa: ${ficha.problema}`].filter(Boolean).join('\n');
  if (!resumen && !ficha.servicio) return null;
  return (
    <a className={className} href="#contacto" onClick={() => { lleva(SERVICIOS.findIndex((s) => s.id === ficha.servicio), '', resumen); medir('chat_a_formulario'); alIr?.(); }}>Enviar al equipo</a>
  );
}
