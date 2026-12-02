// Fechas locales en formato YYYY-MM-DD. Se usa la hora local del usuario,
// nunca UTC, para que "hoy" sea el día que ve en su reloj.

import { ErrorDeDatos } from './catalogo.js';

const FORMATO = /^(\d{4})-(\d{2})-(\d{2})$/;

const dos = (n) => String(n).padStart(2, '0');

/** Date -> "YYYY-MM-DD" (hora local). */
export function aFechaISO(date) {
  return `${date.getFullYear()}-${dos(date.getMonth() + 1)}-${dos(date.getDate())}`;
}

/** "YYYY-MM-DD" -> Date a las 12:00 locales (evita saltos por horario de verano). */
export function deFechaISO(fecha) {
  const m = FORMATO.exec(fecha);
  if (!m) throw new ErrorDeDatos(`Fecha inválida: "${fecha}"`);
  const [, a, mes, d] = m.map(Number);
  const date = new Date(a, mes - 1, d, 12);
  if (date.getFullYear() !== a || date.getMonth() !== mes - 1 || date.getDate() !== d) {
    throw new ErrorDeDatos(`Fecha inválida: "${fecha}"`);
  }
  return date;
}

export function hoyISO(ahora = new Date()) {
  return aFechaISO(ahora);
}

export function sumarDias(fecha, dias) {
  const d = deFechaISO(fecha);
  d.setDate(d.getDate() + dias);
  return aFechaISO(d);
}

/** Valida formato y que no sea futura respecto de `hoy`. */
export function validarFecha(fecha, hoy) {
  deFechaISO(fecha);
  if (fecha > hoy) throw new ErrorDeDatos('No se pueden cargar días futuros.');
  return fecha;
}
