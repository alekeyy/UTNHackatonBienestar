import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mover, puntoDeEntrada, zonaCercana } from '../src/mundo/movimiento.ts';
import { ZONAS, inicioEn, obstaculos, salidaDe, zonasDe } from '../src/mundo/salas.ts';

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

test('al volver se aparece fuera de toda zona y sin chocar con la computadora', () => {
  for (const { id } of ZONAS) {
    const [x, z] = inicioEn('gestion', id);
    assert.equal(zonaCercana(x, z, ZONAS), null, id);
    const [o] = obstaculos('gestion', 1);
    assert.ok(Math.abs(x - o.x) > o.ax + 0.28 || Math.abs(z - o.z) > o.az + 0.28, id);
  }
});

test('la salida es la esquina que mira a la sala de gestión: abajo, izquierda o derecha', () => {
  const esquina = (id) => redondo([salidaDe(id).x, salidaDe(id).z]);
  assert.deepEqual(esquina('fumar'), [2.72, 2.72]);
  assert.deepEqual(esquina('celular'), [-2.72, 2.72]);
  assert.deepEqual(esquina('sueno'), [2.72, -2.72]);
});

test('a la salida se llega caminando en todo estado, y al aparecer se está fuera de ella', () => {
  assert.deepEqual(zonasDe('gestion'), ZONAS);
  for (const id of ['fumar', 'celular', 'sueno']) {
    const { x, z } = salidaDe(id);
    for (const estado of [1, 2, 3]) {
      const obs = obstaculos(id, estado);
      let p = inicioEn(id, null);
      assert.equal(zonaCercana(...p, zonasDe(id)), null);
      assert.ok(!obs.some((o) => Math.abs(p[0] - o.x) < o.ax + 0.28 && Math.abs(p[1] - o.z) < o.az + 0.28), `${id} ${estado}: aparece sobre un objeto`);
      for (let i = 0; i < 100; i++) p = mover(...p, Math.sign(x) * 0.03, Math.sign(z) * 0.03, obs);
      assert.deepEqual(zonaCercana(...p, zonasDe(id)), { id: 'gestion', llego: true }, `${id} ${estado}`);
    }
  }
});

test('la persona al aparecer en la sala de gestión no está en ninguna zona', () => {
  assert.equal(zonaCercana(...inicioEn('gestion', null), ZONAS), null);
});
