import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { direccion, mover } from '../src/mundo/movimiento.ts';
import { P } from '../src/mundo/paleta.ts';

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≈ ${b}`);

test('W va hacia arriba en pantalla y en diagonal no corre más rápido', () => {
  const [x, z] = direccion(1, 0);
  assert.ok(x < 0 && x === z);
  for (const d of [direccion(1, 0), direccion(1, 1), direccion(0, -1)]) cerca(Math.hypot(...d), 1);
  assert.deepEqual(direccion(0, 0).map(Math.abs), [0, 0]);
});

test('no se sale de la plataforma', () => {
  const [x, z] = mover(0, 0, 50, -50, []);
  assert.ok(x < 3 && z > -3);
});

test('no atraviesa objetos y se desliza por el borde', () => {
  const obs = [{ x: 1, z: 0, ax: 0.5, az: 0.5 }];
  const [x, z] = mover(0.2, 0, 0.1, 0.1, obs);
  assert.equal(x, 0.2);
  cerca(z, 0.1);
});

test('si un objeto apareció encima, se puede salir', () => {
  const [x] = mover(1, 0, 0.1, 0, [{ x: 1, z: 0, ax: 0.5, az: 0.5 }]);
  cerca(x, 1.1);
});

test('PALETA.md documenta todos los colores del código', () => {
  const doc = readFileSync(new URL('../../PALETA.md', import.meta.url), 'utf8').toLowerCase();
  assert.deepEqual(Object.values(P).filter((c) => !doc.includes(c)), []);
});
