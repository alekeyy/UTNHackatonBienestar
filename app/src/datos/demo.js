// Datos precargados para la demo de 3 minutos. Ver specs/06-demo.md (rama main).
// Todo se genera RELATIVO a "hoy", así la demo funciona el día que sea.

import { VERSION } from './almacen.js';
import { sumarDias, hoyISO } from './fechas.js';

// Valores del más viejo al más nuevo. null = "sin dato" (no penaliza).
const SERIES = {
  // Partida 15, meta 3. Últimos 7 cargados promedian 12 -> progreso 25% -> estado 1.
  // Termina 5 días antes de hoy: esos 5 días se cargan EN VIVO.
  fumar: {
    puntoDePartida: 15,
    meta: 3,
    terminaHaceDias: 5,
    valores: [16, 15, 15, null, 14, 15, 14, 14, 13, 14, null, 13, 14, 13, 12, 13, 11, 12, 12, 13, 11],
  },
  // Partida 5 h, meta 8 h. Últimos 7 promedian ~6,6 h -> progreso ~55% -> estado 2.
  sueno: {
    puntoDePartida: 5,
    meta: 8,
    terminaHaceDias: 1,
    valores: [5, 5.5, 5, 6, null, 5.5, 6, 6, 5.5, 6.5, 6, null, 6.5, 6, 6.5, 7, 6, 7, 6.5, 6.5, 7],
  },
  // Partida 6 h, meta 2 h. Llegó al 100% a mitad de camino (trofeo) y hoy está en ~89% -> estado 3.
  celular: {
    puntoDePartida: 6,
    meta: 2,
    terminaHaceDias: 1,
    valores: [6, 5.5, 5, null, 4.5, 4, 3.5, 3, 2, 1.5, 2, 1.5, 2, 1.5, 2, 2.5, 3, null, 2.5, 3, 2.5],
  },
};

/**
 * Días que se cargan en vivo en la habitación de Fumar.
 * Con 2 días cargados pasa de estado 1 a 2; con los 5, llega a 3.
 */
export function diasEnVivoFumar(hoy = hoyISO()) {
  return [4, 3, 2, 1, 0].map((hace) => ({ fecha: sumarDias(hoy, -hace), valor: 2 }));
}

/** Genera el objeto completo listo para `almacen.reemplazarDatos()`. */
export function generarDatosDemo(hoy = hoyISO()) {
  const habitos = {};
  for (const [id, s] of Object.entries(SERIES)) {
    const registros = {};
    const n = s.valores.length;
    s.valores.forEach((valor, i) => {
      if (valor === null) return;
      const haceDias = s.terminaHaceDias + (n - 1 - i);
      registros[sumarDias(hoy, -haceDias)] = valor;
    });
    habitos[id] = {
      puntoDePartida: s.puntoDePartida,
      meta: s.meta,
      trofeoObtenido: null, // lo completa el almacén al evaluar
      registros,
    };
  }
  return { version: VERSION, habitos };
}

/** Resetea el almacén al estado inicial de la demo y recalcula trofeos. */
export function cargarDemo(almacen) {
  almacen.reemplazarDatos(generarDatosDemo(almacen.hoy()));
  // Persiste los trofeos que el seed ya merece (celular).
  for (const { id, trofeoObtenido } of almacen.resumen()) {
    if (trofeoObtenido) {
      const datos = almacen.exportar();
      datos.habitos[id].trofeoObtenido = trofeoObtenido;
      almacen.reemplazarDatos(datos);
    }
  }
}

/** true si la URL pide resetear la demo (`?demo=1`). */
export function urlPideDemo(search = globalThis.location?.search ?? '') {
  return new URLSearchParams(search).get('demo') === '1';
}
