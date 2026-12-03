import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearAlmacen, crearStorageEnMemoria, cargarDemo, citasPara, datosDeCita, elegirCita, IDS_HABITOS } from '../src/datos/index.js';
import fumar from '../src/frases/fumar.js';
import celular from '../src/frases/celular.js';
import sueno from '../src/frases/sueno.js';

const FRASES = { fumar, celular, sueno };
const nuevo = () => crearAlmacen({ storage: crearStorageEnMemoria(), hoy: () => '2026-12-02' });
const textos = (almacen, id) => {
  const d = datosDeCita(almacen.calcularEstado(id));
  return citasPara(FRASES[id].citas, d).map((c) => c.texto(d));
};
const sinBasura = (lista) => lista.forEach((t) => assert.doesNotMatch(t, /NaN|undefined|null|Infinity|-\d/));

test('cada habitación declara 10 citas', () => {
  for (const id of IDS_HABITOS) assert.equal(FRASES[id].citas.length, 10);
});

test('con la demo hay citas legibles en las tres habitaciones', () => {
  const a = nuevo();
  cargarDemo(a);
  for (const id of IDS_HABITOS) {
    const lista = textos(a, id);
    assert.ok(lista.length >= 3, id);
    sinBasura(lista);
  }
});

test('elegirCita: al azar, dentro del rango y sin repetir la que se ve', () => {
  assert.equal(elegirCita(null, 5, () => 0), 0);
  assert.equal(elegirCita(null, 5, () => 0.99), 4);
  for (let actual = 0; actual < 5; actual++) {
    for (const r of [0, 0.3, 0.6, 0.99]) {
      const i = elegirCita(actual, 5, () => r);
      assert.ok(i >= 0 && i < 5 && i !== actual, `${actual} -> ${i}`);
    }
  }
  assert.equal(elegirCita(0, 1), 0); // una sola cita: no hay otra
  assert.ok(elegirCita(7, 3, () => 0) < 3); // la lista se achicó desde la última vez
});

test('si empeoró no se felicita por lo ganado', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 10, meta: 5 });
  a.guardarRegistro('fumar', '2026-12-02', 14);
  const lista = textos(a, 'fumar');
  sinBasura(lista);
  assert.ok(lista.some((t) => t.includes('No borra nada')));
  assert.ok(!lista.some((t) => t.includes('A este ritmo')));
});

test('en sueño, dormir más que la meta cuenta como meta cumplida', () => {
  const a = nuevo();
  a.configurarHabito('sueno', { puntoDePartida: 5, meta: 7 });
  a.guardarRegistro('sueno', '2026-12-02', 8);
  const d = datosDeCita(a.calcularEstado('sueno'));
  assert.deepEqual([d.ganado, d.falta, d.enMeta, d.mejor], [3, 0, 1, 8]);
});
