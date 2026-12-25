import type { Canal, Cliente, Contacto, Datos, Servicio } from './crm';

// Gente inventada, para poder usar el CRM mientras no hay base de datos.
const M = 60_000, H = 60 * M, D = 24 * H;

export function datosDeEjemplo(ahora: number): Datos {
  const persona = (id: number, nombre: string, negocio: string, ciudad: string, problema: string, servicio: Servicio, canal: Canal, etapa: number, atras: number, mas: Partial<Contacto> = {}): Contacto =>
    ({ id, nombre, tel: `0412 555 01${10 + id}`, negocio, ciudad, problema, servicio, canal, etapa, quien: id % 3 ? 'Tú' : 'Tu socio', creado: ahora - atras, ultimo: ahora - atras, charla: [], notas: [], ejemplo: true, ...mas });
  // El mediodía de Caracas de dentro de n días, y las 10 de la mañana de mañana.
  const dentro = (n: number) => (Math.floor((ahora - 4 * H) / D) + n) * D + 16 * H;
  // Los pagos de ejemplo son siempre de este mes, para que las cuentas cuadren cualquier día.
  const cobro = (contacto: number, paso: number, monto: number, mensual: boolean, vence?: number, forma?: string): Cliente =>
    ({ contacto, paso, monto, mensual, vence, pagos: forma ? [{ fecha: ahora - M, monto, forma }] : [] });

  return {
    escritos: 0,
    contactos: [
      persona(1, 'Mariela Rojas', 'Pastelería', 'Barquisimeto', 'Le preguntan lo mismo todo el día', 'bot', 'Asistente', 0, 40 * M, { charla: [
        { de: 'persona', texto: 'Tengo una pastelería y siempre me preguntan lo mismo' },
        { de: 'asistente', texto: 'Esos mensajes repetidos quitan tiempo que deberías usar horneando. ¿Te escriben más por WhatsApp o por Instagram?' },
        { de: 'persona', texto: 'Por WhatsApp, como 40 al día' },
        { de: 'asistente', texto: '¿Quieres ver cómo contestaría tu propio chatbot?' },
        { de: 'persona', texto: 'Sí. Me interesa, hablemos' }] }),
      persona(2, 'Carlos Peña', 'Gimnasio', 'Valencia', 'Quiere que sus clientes vean sus pagos', 'medida', 'Asistente', 0, 2 * H, { charla: [
        { de: 'persona', texto: 'Necesito una app para mi gimnasio, que los clientes vean sus pagos' },
        { de: 'asistente', texto: '¿Cómo llevas hoy el control de quién pagó?' },
        { de: 'persona', texto: 'En un cuaderno. Quiero una reunión' }] }),
      persona(3, 'Andrea Salas', 'Consultorio dental', 'Caracas', 'Pierde citas de noche', 'bot', 'Asistente', 1, D, { notas: ['Prefiere que la llamen después de las 4.'], charla: [
        { de: 'persona', texto: 'Pierdo pacientes porque nadie contesta de noche' },
        { de: 'asistente', texto: 'Un chatbot responde a esa hora y deja la cita reservada.' }] }),
      persona(4, 'Luis Moreno', 'Ferretería', 'Maracay', 'Factura a mano y se equivoca', 'auto', 'Formulario', 2, 2 * D, { reunion: dentro(1) - 2 * H, notas: ['Usa Excel y un cuaderno. Tiene dos empleados.'] }),
      persona(5, 'Gabriela Torres', 'Tienda de ropa', 'Valencia', 'Su página no le trae clientes', 'web', 'Formulario', 3, 6 * D, { ultimo: ahora - 3 * D, notas: ['Quiere ver la propuesta con su hermana.'] }),
      persona(6, 'José Rivas', 'Barbería', 'Valencia', 'No puede contestar mientras corta', 'bot', 'WhatsApp', 1, 2 * D),
      persona(7, 'Patricia León', 'Inmobiliaria', 'Caracas', 'Quiere mostrar sus inmuebles', 'web', 'Recomendado', 3, 5 * D, { ultimo: ahora - D }),
      persona(8, 'Miguel Ortiz', 'Tienda de repuestos', 'Puerto La Cruz', 'Copia pedidos a mano', 'auto', 'WhatsApp', 1, 4 * D),
      persona(9, 'Rosa Marín', 'Floristería', 'Mérida', 'Quería vender en línea', 'web', 'Recomendado', 4, 32 * D),
      persona(10, 'Daniel Acosta', 'Restaurante', 'Valencia', 'Perdía reservas en Instagram', 'bot', 'Recomendado', 4, 65 * D),
      persona(11, 'Laura Gil', 'Academia de inglés', 'Valencia', 'Respondía precios a toda hora', 'bot', 'Recomendado', 4, 70 * D),
      persona(12, 'Pedro Lugo', 'Óptica', 'Maracaibo', 'Se le olvidaban las citas', 'bot', 'WhatsApp', 4, 95 * D),
      persona(13, 'Elena Páez', 'Distribuidora', 'Valencia', 'Hacía las facturas dos veces', 'auto', 'Formulario', 4, 80 * D),
    ],
    clientes: [
      cobro(10, 3, 247, true, dentro(1)),
      cobro(9, 2, 450, false, dentro(12)),
      cobro(11, 3, 97, true, dentro(5)),
      cobro(12, 3, 97, true, dentro(28), 'Pago móvil'),
      cobro(13, 3, 600, false, undefined, 'Binance'),
    ],
  };
}
