import { test } from 'node:test';
import assert from 'node:assert/strict';
import { puedeElegirHabitacion } from '../src/mundo/movimiento.ts';

test('solo se elige una habitación abierta, desde la sala de gestión y sin bloqueo', () => {
  const base = { abierta: true, lugar: 'gestion', bloqueado: false };
  assert.equal(puedeElegirHabitacion(base), true);
  assert.equal(puedeElegirHabitacion({ ...base, abierta: false }), false);
  assert.equal(puedeElegirHabitacion({ ...base, lugar: 'sueno' }), false);
  assert.equal(puedeElegirHabitacion({ ...base, bloqueado: true }), false);
});
