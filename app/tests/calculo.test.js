import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularProgreso,
  estadoPorProgreso,
  calcularTendencia,
  evaluarHabito,
  ordenarRegistros,
} from '../src/datos/calculo.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≈ ${b}`);

test('progreso: menos es mejor', () => {
  close(calcularProgreso(15, 3, 12), 0.25);
  close(calcularProgreso(15, 3, 3), 1);
});

test('progreso: más es mejor usa la misma fórmula', () => {
  close(calcularProgreso(5, 8, 7), 2 / 3);
});

test('progreso se recorta a 0..1', () => {
  assert.equal(calcularProgreso(15, 3, 20), 0); // peor que el punto de partida
  assert.equal(calcularProgreso(15, 3, 0), 1); // mejor que la meta
  assert.equal(calcularProgreso(5, 8, 10), 1);
});

test('estado por umbrales sin estado previo', () => {
  assert.equal(estadoPorProgreso(0), 1);
  assert.equal(estadoPorProgreso(0.39), 1);
  assert.equal(estadoPorProgreso(0.4), 2);
  assert.equal(estadoPorProgreso(0.79), 2);
  assert.equal(estadoPorProgreso(0.8), 3);
  assert.equal(estadoPorProgreso(1), 3);
});

test('zona de tolerancia: bajar requiere caer 5 puntos bajo el umbral', () => {
  assert.equal(estadoPorProgreso(0.76, 3), 3);
  assert.equal(estadoPorProgreso(0.74, 3), 2);
  assert.equal(estadoPorProgreso(0.36, 2), 2);
  assert.equal(estadoPorProgreso(0.34, 2), 1);
  assert.equal(estadoPorProgreso(0.2, 3), 1); // caída grande baja directo
  assert.equal(estadoPorProgreso(0.5, 1), 2); // subir no tiene tolerancia
});

test('un solo mal día no baja una habitación en estado 3', () => {
  const registros = {};
  for (let d = 1; d <= 7; d++) registros[`2026-11-0${d}`] = 3; // en la meta
  registros['2026-11-08'] = 15; // recaída de un día
  const ev = evaluarHabito({ puntoDePartida: 15, meta: 3, registros });
  // promedio = (6*3 + 15)/7 ≈ 4,71 -> progreso ≈ 0,857
  assert.equal(ev.estado, 3);
});

test('sin datos: habitación cerrada', () => {
  const ev = evaluarHabito({ puntoDePartida: 15, meta: 3, registros: {} });
  assert.equal(ev.desbloqueada, false);
  assert.equal(ev.tendencia, null);
  assert.equal(evaluarHabito(null).desbloqueada, false);
});

test('con 1 día se desbloquea pero no hay curva ni tendencia', () => {
  const ev = evaluarHabito({ puntoDePartida: 15, meta: 3, registros: { '2026-11-01': 10 } });
  assert.equal(ev.desbloqueada, true);
  assert.equal(ev.puedeMostrarCurva, false);
  assert.equal(ev.tendencia, null);
});

test('promedio usa los últimos 7 días CARGADOS, no calendario', () => {
  const registros = { '2026-01-01': 15 }; // muy viejo, queda fuera de la ventana
  for (let d = 10; d <= 16; d++) registros[`2026-11-${d}`] = 6;
  const ev = evaluarHabito({ puntoDePartida: 15, meta: 3, registros });
  assert.equal(ev.promedioReciente, 6);
});

test('días sin dato no cuentan como malos', () => {
  const ev = evaluarHabito({
    puntoDePartida: 15,
    meta: 3,
    registros: { '2026-11-01': 3, '2026-11-20': 3 }, // 18 días sin dato en el medio
  });
  assert.equal(ev.promedioReciente, 3);
  assert.equal(ev.estado, 3);
});

test('tendencia en la dirección "mejor es"', () => {
  const s = (vals) => vals.map((valor, i) => ({ fecha: `2026-11-0${i + 1}`, valor }));
  assert.equal(calcularTendencia(s([14, 13, 12, 10, 9, 8]), 15, 3), 'mejora');
  assert.equal(calcularTendencia(s([8, 9, 10, 12, 13, 14]), 15, 3), 'empeora');
  assert.equal(calcularTendencia(s([5, 6, 6, 7, 8, 8]), 5, 8), 'mejora');
  assert.equal(calcularTendencia(s([10, 10, 10, 10]), 15, 3), 'estable');
  assert.equal(calcularTendencia(s([10, 10]), 15, 3), null);
});

test('historial registra cambios de estado y primera meta', () => {
  const registros = {
    '2026-11-01': 15,
    '2026-11-02': 3,
    '2026-11-03': 3,
    '2026-11-04': 3,
    '2026-11-05': 3,
    '2026-11-06': 3,
    '2026-11-07': 3,
    '2026-11-08': 3,
  };
  const ev = evaluarHabito({ puntoDePartida: 15, meta: 3, registros });
  assert.deepEqual(
    ev.cambios.map((c) => [c.de, c.a]),
    [
      [1, 2],
      [2, 3],
    ]
  );
  assert.equal(ev.fechaPrimeraMeta, '2026-11-08');
  assert.equal(ev.historial.length, 8);
});

test('ordenarRegistros ordena por fecha', () => {
  assert.deepEqual(ordenarRegistros({ '2026-11-03': 1, '2026-11-01': 2 }), [
    { fecha: '2026-11-01', valor: 2 },
    { fecha: '2026-11-03', valor: 1 },
  ]);
});
