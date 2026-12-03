import { test } from 'node:test';
import assert from 'node:assert/strict';
import { puntoDeEntrada, zonaCercana } from '../src/mundo/movimiento.ts';
import { ZONAS } from '../src/mundo/salas.ts';

const redondo = (p) => p.map((v) => Math.round(v * 1000) / 1000);

test('el punto de entrada de cada habitación cae sobre el borde caminable (spec 27)', () => {
  const porId = Object.fromEntries(ZONAS.map((z) => [z.id, redondo([z.x, z.z])]));
  assert.deepEqual(porId.fumar, [-2.72, -2.72]);
  assert.deepEqual(porId.celular, [2.72, -2.72]);
  assert.deepEqual(porId.sueno, [-0.94, 2.72]);
});

test('puntoDeEntrada no sale de la plataforma', () => {
  assert.deepEqual(redondo(puntoDeEntrada(40, -40)), [2.72, -2.72]);
  assert.deepEqual(redondo(puntoDeEntrada(1, 1)), [1, 1]);
});

test('lejos de todas las zonas no hay nada; cerca resalta; llegar al punto viaja', () => {
  const zona = [{ id: 'fumar', x: -2.72, z: -2.72 }];
  assert.equal(zonaCercana(0, 0, zona), null);
  assert.deepEqual(zonaCercana(-2.72 + 1, -2.72, zona), { id: 'fumar', llego: false });
  assert.deepEqual(zonaCercana(-2.72 + 0.2, -2.72, zona), { id: 'fumar', llego: true });
  assert.deepEqual(zonaCercana(-2.72, -2.72, zona), { id: 'fumar', llego: true });
});

test('si hay dos zonas en alcance, gana la más cercana', () => {
  const zonas = [{ id: 'a', x: 0, z: 0 }, { id: 'b', x: 1.5, z: 0 }];
  assert.deepEqual(zonaCercana(0.9, 0, zonas), { id: 'b', llego: false });
});

test('la persona al aparecer en la sala de gestión no está en ninguna zona', () => {
  assert.equal(zonaCercana(0.2, 0.9, ZONAS), null);
});
