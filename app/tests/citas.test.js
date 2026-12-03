import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearAlmacen, crearStorageEnMemoria, cargarDemo, citasPara, datosDeCita, IDS_HABITOS } from '../src/datos/index.js';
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
