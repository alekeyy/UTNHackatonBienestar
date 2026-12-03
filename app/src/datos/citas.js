// Datos con los que se arman las citas de cada habitación. Ver specs/16-contenido-de-habitaciones.md.
import { mejora } from './catalogo.js';
import { VENTANA_PROMEDIO } from './calculo.js';

const dec = (n) => Math.round(n * 10) / 10;

/** Número para mostrar: "7,5", "12.400". */
export const num = (n) => dec(n).toLocaleString('es-AR');

/** "1 día", "3 días". */
export const plural = (n, uno, varios) => `${num(n)} ${dec(n) === 1 ? uno : varios}`;

/** @param h resultado de `almacen.calcularEstado(id)` de un hábito con registros */
export function datosDeCita(h) {
  const menos = h.mejorEs === 'menos';
  const ultimos = h.historial.slice(-VENTANA_PROMEDIO).map((r) => r.valor);
  const hoy = h.promedioReciente;
  const resta = (a, b) => dec(menos ? a - b : b - a);
  return {
    partida: h.puntoDePartida,
    meta: h.meta,
    hoy: dec(hoy),
    ganado: resta(h.puntoDePartida, hoy), // mejora por día; negativo si empeoró
    falta: Math.max(0, resta(hoy, h.meta)),
    dias: h.diasCargados,
    mejor: menos ? Math.min(...ultimos) : Math.max(...ultimos),
    enMeta: ultimos.filter((v) => v === h.meta || mejora(h.id, h.meta, v)).length,
    pct: Math.round(h.progreso * 100),
  };
}

/** Las citas que corresponden a estos datos, en orden. */
export const citasPara = (lista, d) => lista.filter((c) => !c.si || c.si(d));

/** Índice al azar entre 0 y total − 1. Si hay más de una, nunca repite `actual` (null = ninguna en pantalla). */
export function elegirCita(actual, total, azar = Math.random) {
  if (total <= 1) return 0;
  if (actual === null) return Math.floor(azar() * total);
  const salto = 1 + Math.floor(azar() * (total - 1)); // 1..total-1: nunca vuelve a la misma
  return ((actual % total) + salto) % total;
}
