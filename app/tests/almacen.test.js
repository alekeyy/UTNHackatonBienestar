import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  crearAlmacen,
  crearStorageEnMemoria,
  CLAVE_STORAGE,
  ErrorDeDatos,
  sumarDias,
  deFechaISO,
} from '../src/datos/index.js';

const HOY = '2026-12-02';
const nuevo = (storage = crearStorageEnMemoria()) => crearAlmacen({ storage, hoy: () => HOY });

test('guardar requiere configurar el hábito primero', () => {
  const a = nuevo();
  assert.throws(() => a.guardarRegistro('fumar', HOY, 5), ErrorDeDatos);
});

test('configuración inválida: meta igual a partida', () => {
  const a = nuevo();
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 10, meta: 10 }), /distinto/);
});

test('la meta va en la dirección que mejora', () => {
  const a = nuevo();
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 10, meta: 12 }), /menor/);
  assert.throws(() => a.configurarHabito('celular', { puntoDePartida: 4, meta: 5 }), /menor/);
  assert.throws(() => a.configurarHabito('sueno', { puntoDePartida: 7, meta: 6 }), /mayor/);
  assert.equal(a.calcularEstado('fumar').configurado, false); // nada quedó guardado
});

test('lo declarado no se puede cambiar; reiniciar borra todo y permite declarar de nuevo', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 2);
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 20, meta: 1 }), /ya está declarado/);
  assert.equal(a.calcularEstado('fumar').puntoDePartida, 15);

  let avisos = 0;
  a.suscribir(() => avisos++);
  a.borrarHabito('fumar');
  assert.equal(avisos, 1);
  const ev = nuevo(storage).calcularEstado('fumar'); // otra instancia: también se borró del storage
  assert.equal(ev.configurado, false);
  assert.equal(ev.desbloqueada, false);
  assert.equal(ev.trofeo, false);
  a.configurarHabito('fumar', { puntoDePartida: 20, meta: 10 });
  assert.equal(a.calcularEstado('fumar').diasCargados, 0);
});

test('hábito fuera del catálogo', () => {
  assert.throws(() => nuevo().calcularEstado('cafe'), ErrorDeDatos);
});

test('no se cargan días futuros', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  assert.throws(() => a.guardarRegistro('fumar', '2026-12-03', 5), /futuros/);
});

test('carga retroactiva sin límite', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', '2019-01-01', 5);
  assert.equal(a.obtenerRegistro('fumar', '2019-01-01'), 5);
});

test('validación de valores', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.configurarHabito('sueno', { puntoDePartida: 5, meta: 8 });
  assert.throws(() => a.guardarRegistro('fumar', HOY, -1), ErrorDeDatos);
  assert.throws(() => a.guardarRegistro('fumar', HOY, 2.5), /entero/);
  assert.throws(() => a.guardarRegistro('sueno', HOY, 25), ErrorDeDatos);
  assert.throws(() => a.guardarRegistro('sueno', HOY, 'abc'), ErrorDeDatos);
  a.guardarRegistro('sueno', HOY, '7,5'); // coma decimal desde un input
  assert.equal(a.obtenerRegistro('sueno', HOY), 7.5);
});

test('fechas inválidas', () => {
  assert.throws(() => deFechaISO('2026-02-30'), ErrorDeDatos);
  assert.throws(() => deFechaISO('2/12/2026'), ErrorDeDatos);
  assert.equal(sumarDias('2026-12-31', 1), '2027-01-01');
});

test('editar un día reemplaza el valor', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  a.guardarRegistro('fumar', HOY, 4);
  assert.equal(a.obtenerRegistro('fumar', HOY), 4);
  assert.equal(a.calcularEstado('fumar').diasCargados, 1);
});

test('guardarRegistro informa el cambio de estado para animar', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  const r1 = a.guardarRegistro('fumar', '2026-11-30', 14);
  assert.equal(r1.antes.desbloqueada, false);
  assert.equal(r1.despues.desbloqueada, true);
  assert.equal(r1.despues.estado, 1);
  const r2 = a.guardarRegistro('fumar', '2026-12-01', 2); // promedio 8 -> 58%
  assert.equal(r2.cambioDeEstado, true);
  assert.equal(r2.antes.estado, 1);
  assert.equal(r2.despues.estado, 2);
});

test('persiste en storage y se recupera en otra instancia', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  a.configurarHabito('celular', { puntoDePartida: 6, meta: 2 });
  a.guardarRegistro('celular', HOY, 3);
  assert.ok(storage.getItem(CLAVE_STORAGE));
  const b = nuevo(storage);
  assert.equal(b.obtenerRegistro('celular', HOY), 3);
});

test('storage corrupto arranca vacío sin romper', () => {
  const storage = crearStorageEnMemoria();
  storage.setItem(CLAVE_STORAGE, '{no es json');
  assert.equal(nuevo(storage).calcularEstado('fumar').desbloqueada, false);
});

test('el trofeo es permanente aunque se editen días', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  const r = a.guardarRegistro('fumar', HOY, 2);
  assert.equal(r.trofeoNuevo, true);
  a.guardarRegistro('fumar', HOY, 14); // edita el día que dio el trofeo
  const ev = a.calcularEstado('fumar');
  assert.equal(ev.alcanzoMeta, false);
  assert.equal(ev.trofeo, true);
  assert.equal(ev.trofeoObtenido, HOY);
});

test('resumen devuelve las 3 habitaciones', () => {
  const r = nuevo().resumen();
  assert.deepEqual(
    r.map((h) => h.id),
    ['sueno', 'celular', 'fumar']
  );
  assert.ok(r.every((h) => !h.desbloqueada));
});

test('suscribir notifica cambios', () => {
  const a = nuevo();
  const eventos = [];
  const salir = a.suscribir((e) => eventos.push(e));
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  salir();
  a.guardarRegistro('fumar', HOY, 9);
  assert.equal(eventos.length, 2);
});

test('borrarRegistro vuelve el día a "sin dato"', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  a.borrarRegistro('fumar', HOY);
  assert.equal(a.obtenerRegistro('fumar', HOY), null);
  assert.equal(a.calcularEstado('fumar').desbloqueada, false);
});
