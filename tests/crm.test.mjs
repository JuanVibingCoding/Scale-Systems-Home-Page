// Reglas del CRM.  Uso:  node --test tests/crm.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as crm from '../src/lib/crm.ts';
import { datosDeEjemplo } from '../src/lib/crm-ejemplo.ts';

const T = Date.parse('2026-12-24T11:00:00-04:00');
const titulos = (d, t = T) => crm.tareasDe(d, t).map((x) => x.titulo);
const persona = (d, id) => d.contactos.find((p) => p.id === id);

test('la lista de hoy sale en orden de urgencia', () => {
  assert.deepEqual(titulos(datosDeEjemplo(T)), ['Responde a Carlos Peña', 'Responde a Mariela Rojas', 'Cóbrale a Daniel Acosta', 'Pregúntale a Gabriela Torres', 'Confirma con Luis Moreno']);
});

test('escribirle a cada uno deja la lista vacía y nadie se repite', () => {
  let d = datosDeEjemplo(T), n = 0;
  for (let t; (t = crm.tareasDe(d, T)[0]); n++) { assert.ok(n < 20); d = crm.escrito(d, t, T); }
  assert.equal(n, 5); assert.equal(d.escritos, 5);
  assert.equal(persona(d, 1).etapa, crm.CONVERSANDO);
  // La propuesta vuelve a salir a los tres días sin respuesta; el cobro, a los dos.
  const luego = titulos(d, T + 3 * crm.DIA);
  assert.ok(luego.includes('Pregúntale a Gabriela Torres')); assert.ok(luego.includes('Cóbrale a Daniel Acosta'));
});

test('"para mañana" la esconde hoy y la trae mañana', () => {
  const d = crm.cambiaContacto(datosDeEjemplo(T), 1, { pausa: crm.enDias(T, 1) });
  assert.ok(!titulos(d).includes('Responde a Mariela Rojas'));
  assert.ok(titulos(d, Date.parse('2026-12-25T00:05:00-04:00')).includes('Responde a Mariela Rojas'));
});

test('las cuentas cuadran al cobrar, en cualquier día del mes', () => {
  for (const t of [T, Date.parse('2026-12-31T23:59:30-04:00'), Date.parse('2027-01-01T00:30:00-04:00')]) {
    const a = datosDeEjemplo(t), antes = crm.cuentas(a.clientes, t);
    assert.deepEqual(antes, { entro: 697, falta: 794, total: 1491 });
    assert.deepEqual(crm.cuentas(crm.registraPago(a, 10, 'Binance', t).clientes, t), { entro: 944, falta: 547, total: 1491 });
  }
});

test('la mensualidad se vuelve a deber el mes siguiente; el proyecto no', () => {
  let d = crm.registraPago(datosDeEjemplo(T), 10, 'Binance', T); d = crm.registraPago(d, 9, 'Transferencia', T);
  const enero = Date.parse('2027-01-10T10:00:00-04:00'), k = (id) => d.clientes.find((x) => x.contacto === id);
  assert.equal(crm.debe(k(10), T), false); assert.equal(crm.debe(k(10), enero), true); assert.equal(crm.debe(k(9), enero), false);
  assert.equal(crm.aCampo(k(10).vence), '2027-01-25');
  assert.equal(crm.aCampo(crm.mesSiguiente(crm.deCampo('2027-01-31'))), '2027-02-28');
});

test('pasar a Cliente crea su cobro, y sacarlo por error lo quita sin perder pagos', () => {
  let d = crm.mueve(datosDeEjemplo(T), 5, crm.CLIENTE, T);
  assert.equal(d.clientes.length, 6); assert.equal(crm.mueve(d, 5, crm.PROPUESTA, T).clientes.length, 5);
  assert.equal(crm.registraPago(d, 5, 'Binance', T), d, 'sin monto no se registra un pago');
  d = crm.mueve(datosDeEjemplo(T), 12, crm.PERDIDO, T); assert.equal(d.clientes.length, 5);
});

test('fechas en hora de Venezuela', () => {
  const t = Date.parse('2026-12-24T23:30:00-04:00');
  assert.equal(crm.fecha(t), '24 de diciembre'); assert.equal(crm.hora(t), '11:30 p. m.');
  assert.equal(crm.cuando(t + crm.HORA, t), 'mañana'); assert.equal(crm.deCampo(crm.aCampo(t, true)), t);
  assert.equal(crm.hace(t - crm.HORA, t), 'hace 1 hora'); assert.equal(crm.deCampo(''), undefined);
});

test('montos', () => {
  assert.deepEqual([97, 1491, 97.5, 1234567].map(crm.plata), ['$97', '$1.491', '$97,50', '$1.234.567']);
});

test('números de WhatsApp', () => {
  for (const n of ['0412 555 0134', '+58 412-555-0134', '412 555 0134', '0058 4125550134']) assert.match(crm.whatsappDe(n, 'Hola'), /^https:\/\/wa\.me\/584125550134\?text=Hola$/);
});
