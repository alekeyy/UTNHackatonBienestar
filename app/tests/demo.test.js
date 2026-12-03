import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  crearAlmacen,
  crearStorageEnMemoria,
  cargarDemo,
  diasEnVivoFumar,
  generarDatosDemo,
  urlPideDemo,
} from '../src/datos/index.js';

// Varias fechas, incluido un cambio de año y un mes corto.
const FECHAS = ['2026-12-02', '2027-01-03', '2027-03-01'];

for (const HOY of FECHAS) {
  const preparar = () => {
    const a = crearAlmacen({ storage: crearStorageEnMemoria(), hoy: () => HOY });
    cargarDemo(a);
    return a;
  };

  test(`[${HOY}] pasillo: fumar 1, sueño 2, celular 3 con trofeo`, () => {
    const a = preparar();
    assert.equal(a.calcularEstado('fumar').estado, 1);
    assert.equal(a.calcularEstado('sueno').estado, 2);
    const cel = a.calcularEstado('celular');
    assert.equal(cel.estado, 3);
    assert.equal(cel.trofeo, true);
    assert.ok(a.resumen().every((h) => h.desbloqueada && h.puedeMostrarCurva));
  });

  test(`[${HOY}] no hay datos futuros y fumar deja libres los días en vivo`, () => {
    const datos = generarDatosDemo(HOY);
    for (const h of Object.values(datos.habitos)) {
      assert.ok(Object.keys(h.registros).every((f) => f <= HOY));
    }
    for (const { fecha } of diasEnVivoFumar(HOY)) {
      assert.equal(datos.habitos.fumar.registros[fecha], undefined);
    }
  });

  test(`[${HOY}] carga en vivo de fumar: 1 -> 2 -> 3`, () => {
    const a = preparar();
    const transiciones = diasEnVivoFumar(HOY)
      .map(({ fecha, valor }) => a.guardarRegistro('fumar', fecha, valor))
      .filter((r) => r.cambioDeEstado)
      .map((r) => [r.antes.estado, r.despues.estado]);
    assert.deepEqual(transiciones, [
      [1, 2],
      [2, 3],
    ]);
  });

  test(`[${HOY}] el trofeo de celular sobrevive a una recarga`, () => {
    const storage = crearStorageEnMemoria();
    cargarDemo(crearAlmacen({ storage, hoy: () => HOY }));
    const b = crearAlmacen({ storage, hoy: () => HOY });
    assert.ok(b.exportar().habitos.celular.trofeoObtenido);
  });
}

test('urlPideDemo', () => {
  assert.equal(urlPideDemo('?demo=1'), true);
  assert.equal(urlPideDemo('?x=2&demo=1'), true);
  assert.equal(urlPideDemo(''), false);
});
