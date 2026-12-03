import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recomendar, validarConfiguracion } from '../src/datos/index.js';

const metas = (id, p) => recomendar(id, p).map((r) => r.meta);

test('tres grupos, del cambio más chico al más grande', () => {
  assert.deepEqual(recomendar('fumar', 20).map((r) => r.nombre), ['De a poquito', 'A buen ritmo', 'Con todo']);
  assert.deepEqual(metas('fumar', 20), [19, 15, 10]);
  assert.deepEqual(metas('celular', 6), [5.5, 4.5, 3]);
  assert.deepEqual(metas('sueno', 5), [5.5, 6, 7]);
});

test('bordes: se ocultan repetidas e imposibles', () => {
  assert.deepEqual(metas('fumar', 0), []);
  assert.deepEqual(metas('fumar', 1), [0]);
  assert.deepEqual(metas('fumar', 2), [1]);
  assert.deepEqual(metas('celular', 0.5), [0]);
  assert.deepEqual(metas('sueno', 8.5), [9]);
  assert.deepEqual(metas('sueno', 9), []);
});

test('toda recomendación pasa la validación de la declaración', () => {
  for (const [id, max, paso] of [['fumar', 100, 1], ['celular', 24, 0.1], ['sueno', 24, 0.1]]) {
    for (let i = 0; i * paso <= max; i++) {
      const p = Math.round(i * paso * 10) / 10;
      for (const meta of metas(id, p)) assert.doesNotThrow(() => validarConfiguracion(id, { puntoDePartida: p, meta }), `${id} ${p} → ${meta}`);
    }
  }
});
