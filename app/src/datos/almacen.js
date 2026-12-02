// Persistencia en localStorage + API que usan las pantallas.
// Ver specs/01-modulo-datos.md.

import { IDS_HABITOS, obtenerHabito, validarValor, validarConfiguracion, ErrorDeDatos } from './catalogo.js';
import { hoyISO, validarFecha } from './fechas.js';
import { evaluarHabito, ordenarRegistros } from './calculo.js';

export const CLAVE_STORAGE = 'casa-habitos:v1';
export const VERSION = 1;

export function datosVacios() {
  return { version: VERSION, habitos: {} };
}

/** Storage en memoria para tests o cuando localStorage no está disponible. */
export function crearStorageEnMemoria() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  };
}

function storagePorDefecto() {
  try {
    const s = globalThis.localStorage;
    const prueba = '__casa-habitos-prueba__';
    s.setItem(prueba, '1');
    s.removeItem(prueba);
    return s;
  } catch {
    // Modo privado, bloqueado, o Node: seguimos en memoria.
    return crearStorageEnMemoria();
  }
}

/**
 * @param {object} [opciones]
 * @param {Storage} [opciones.storage]   por defecto localStorage (o memoria si falla)
 * @param {() => string} [opciones.hoy]  devuelve "YYYY-MM-DD"; inyectable para tests/demo
 */
export function crearAlmacen({ storage = storagePorDefecto(), hoy = () => hoyISO() } = {}) {
  let datos = leer();
  const oyentes = new Set();

  function leer() {
    try {
      const crudo = storage.getItem(CLAVE_STORAGE);
      if (!crudo) return datosVacios();
      const d = JSON.parse(crudo);
      if (d?.version !== VERSION || typeof d.habitos !== 'object') return datosVacios();
      return d;
    } catch {
      return datosVacios();
    }
  }

  function escribir() {
    try {
      storage.setItem(CLAVE_STORAGE, JSON.stringify(datos));
    } catch {
      // Sin espacio o bloqueado: la sesión sigue funcionando en memoria.
    }
  }

  function habitoCrudo(id) {
    obtenerHabito(id);
    return datos.habitos[id] ?? null;
  }

  function evaluar(id) {
    const h = habitoCrudo(id);
    const ev = evaluarHabito(h);
    // El trofeo es permanente: si alguna vez se alcanzó, queda aunque luego se editen días.
    const trofeoObtenido = h?.trofeoObtenido ?? ev.fechaPrimeraMeta ?? null;
    return {
      id,
      ...obtenerHabito(id),
      configurado: Boolean(h),
      puntoDePartida: h?.puntoDePartida ?? null,
      meta: h?.meta ?? null,
      ...ev,
      trofeo: trofeoObtenido !== null,
      trofeoObtenido,
    };
  }

  function guardarYNotificar(id, antes) {
    const despues = evaluar(id);
    const h = datos.habitos[id];
    if (h && !h.trofeoObtenido && despues.trofeoObtenido) h.trofeoObtenido = despues.trofeoObtenido;
    escribir();
    const cambio = {
      habito: id,
      antes,
      despues,
      cambioDeEstado: antes.estado !== despues.estado || antes.desbloqueada !== despues.desbloqueada,
      trofeoNuevo: !antes.trofeo && despues.trofeo,
    };
    oyentes.forEach((fn) => fn(cambio));
    return cambio;
  }

  return {
    /** Declara punto de partida y meta, una sola vez: para cambiarlos hay que reiniciar el hábito. */
    configurarHabito(id, config) {
      const antes = evaluar(id);
      if (antes.configurado) throw new ErrorDeDatos('Este hábito ya está declarado. Para cambiarlo, reinicialo.');
      datos.habitos[id] = { ...validarConfiguracion(id, config), trofeoObtenido: null, registros: {} };
      return guardarYNotificar(id, antes);
    },

    /** Borra declaración, registros y trofeo del hábito: la habitación vuelve a estar cerrada. */
    borrarHabito(id) {
      const antes = evaluar(id);
      delete datos.habitos[id];
      return guardarYNotificar(id, antes);
    },

    /**
     * Crea o edita el valor de un día. Devuelve {antes, despues, cambioDeEstado, trofeoNuevo}
     * para que la habitación decida si animar la transición.
     */
    guardarRegistro(id, fecha, valor) {
      const h = habitoCrudo(id);
      if (!h) throw new ErrorDeDatos('Primero definí tu punto de partida y tu meta.');
      validarFecha(fecha, hoy());
      const n = validarValor(id, valor);
      const antes = evaluar(id);
      h.registros[fecha] = n;
      return guardarYNotificar(id, antes);
    },

    borrarRegistro(id, fecha) {
      const h = habitoCrudo(id);
      if (!h || !(fecha in h.registros)) return null;
      const antes = evaluar(id);
      delete h.registros[fecha];
      return guardarYNotificar(id, antes);
    },

    /** Valor cargado para un día, o null ("sin dato"). */
    obtenerRegistro(id, fecha) {
      return habitoCrudo(id)?.registros[fecha] ?? null;
    },

    /** Estado completo de una habitación (ver evaluarHabito + trofeo). */
    calcularEstado: evaluar,

    /** Resumen de las 3 habitaciones para el pasillo. */
    resumen() {
      return IDS_HABITOS.map(evaluar);
    },

    /** Serie ordenada solo con días cargados, para la curva. */
    serieParaCurva(id) {
      return ordenarRegistros(habitoCrudo(id)?.registros);
    },

    hoy,

    /** Reemplaza todos los datos (p. ej. con el seed de demo). */
    reemplazarDatos(nuevos) {
      if (nuevos?.version !== VERSION) throw new ErrorDeDatos('Formato de datos incompatible.');
      datos = structuredClone(nuevos);
      escribir();
      oyentes.forEach((fn) => fn({ habito: null, reemplazo: true }));
    },

    exportar() {
      return structuredClone(datos);
    },

    borrarTodo() {
      datos = datosVacios();
      escribir();
      oyentes.forEach((fn) => fn({ habito: null, reemplazo: true }));
    },

    /** Escucha cambios. Devuelve una función para dejar de escuchar. */
    suscribir(fn) {
      oyentes.add(fn);
      return () => oyentes.delete(fn);
    },
  };
}
