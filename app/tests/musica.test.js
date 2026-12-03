import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ESTADO_NEUTRO, MUSICA_POR_ESTADO, PASOS, armarPatron, estadoMusical, frecuenciaDeMidi, midiDeNota } from '../src/musica/patrones.js';
import { CLAVE_SILENCIO, crearPreferenciaSilencio } from '../src/musica/silencio.js';
import { crearStorageEnMemoria } from '../src/datos/index.js';

const cantidadDeNotas = (estado) => armarPatron(estado).reduce((n, nota) => n + nota.notas.length, 0);

test('cada estado arma un loop de 64 pasos con su tempo', () => {
  assert.deepEqual([1, 2, 3].map((e) => MUSICA_POR_ESTADO[e].tempo), [70, 85, 100]);
  for (const e of [1, 2, 3]) {
    for (const nota of armarPatron(e)) {
      assert.ok(nota.paso >= 0 && nota.paso < PASOS, `paso ${nota.paso}`);
      assert.ok(nota.intensidad > 0 && nota.intensidad <= 1);
    }
    assert.equal(armarPatron(e).filter((n) => n.capa === 'acordes').length, 4); // un acorde por compás
  }
});

test('la cantidad de notas crece del estado 1 al 3', () => {
  assert.ok(cantidadDeNotas(1) < cantidadDeNotas(2));
  assert.ok(cantidadDeNotas(2) < cantidadDeNotas(3));
});

test('el estado 1 no tiene bajo; el 2 y el 3 sí', () => {
  const conBajo = (e) => armarPatron(e).some((n) => n.capa === 'bajo');
  assert.deepEqual([1, 2, 3].map(conBajo), [false, true, true]);
});

test('el bajo queda en la octava 2', () => {
  for (const e of [2, 3]) for (const n of armarPatron(e).filter((x) => x.capa === 'bajo')) assert.ok(n.notas[0] >= 36 && n.notas[0] < 48);
});

test('notas y frecuencias', () => {
  assert.equal(midiDeNota('A4'), 69);
  assert.equal(midiDeNota('G#3'), 56);
  assert.equal(frecuenciaDeMidi(69), 440);
});

test('sala de gestión y habitación cerrada suenan en el estado neutro', () => {
  assert.equal(ESTADO_NEUTRO, 2);
  assert.equal(estadoMusical('gestion', undefined), 2);
  assert.equal(estadoMusical('fumar', { estado: 1, abierta: false }), 2);
  assert.equal(estadoMusical('fumar', { estado: 1, abierta: true }), 1);
  assert.equal(estadoMusical('sueno', { estado: 3, abierta: true }), 3);
});

test('silencio: por defecto suena; guardado, sobrevive a recargar', () => {
  const storage = crearStorageEnMemoria();
  assert.equal(crearPreferenciaSilencio(storage).estaSilenciada(), false);
  crearPreferenciaSilencio(storage).guardarSilencio(true);
  assert.equal(crearPreferenciaSilencio(storage).estaSilenciada(), true);
  assert.equal(storage.getItem(CLAVE_SILENCIO), '1');
  crearPreferenciaSilencio(storage).guardarSilencio(false);
  assert.equal(crearPreferenciaSilencio(storage).estaSilenciada(), false);
});

test('silencio: sin storage disponible no rompe', () => {
  const roto = { getItem() { throw new Error('bloqueado'); }, setItem() { throw new Error('bloqueado'); }, removeItem() { throw new Error('bloqueado'); } };
  const p = crearPreferenciaSilencio(roto);
  assert.doesNotThrow(() => p.guardarSilencio(true));
  assert.equal(p.estaSilenciada(), false);
});
