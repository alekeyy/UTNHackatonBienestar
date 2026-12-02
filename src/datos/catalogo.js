// Catálogo cerrado de hábitos. Ver specs/01-modulo-datos.md.
// `mejorEs` es solo informativo: el cálculo del progreso no lo necesita,
// porque la dirección sale de comparar punto de partida y meta.

export const HABITOS = Object.freeze({
  sueno: Object.freeze({
    id: 'sueno',
    nombre: 'Sueño',
    unidad: 'horas dormidas',
    unidadCorta: 'h',
    mejorEs: 'mas',
    min: 0,
    max: 24,
    entero: false,
  }),
  celular: Object.freeze({
    id: 'celular',
    nombre: 'Celular',
    unidad: 'horas de pantalla',
    unidadCorta: 'h',
    mejorEs: 'menos',
    min: 0,
    max: 24,
    entero: false,
  }),
  fumar: Object.freeze({
    id: 'fumar',
    nombre: 'Fumar',
    unidad: 'cigarrillos',
    unidadCorta: 'cig.',
    mejorEs: 'menos',
    min: 0,
    max: 100,
    entero: true,
  }),
});

export const IDS_HABITOS = Object.freeze(Object.keys(HABITOS));

export function obtenerHabito(id) {
  const habito = HABITOS[id];
  if (!habito) throw new ErrorDeDatos(`Hábito desconocido: "${id}"`);
  return habito;
}

/** Error de validación con mensaje listo para mostrar al usuario. */
export class ErrorDeDatos extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = 'ErrorDeDatos';
  }
}

/** Valida un valor diario para un hábito. Devuelve el número o lanza ErrorDeDatos. */
export function validarValor(id, valor) {
  const h = obtenerHabito(id);
  const n = typeof valor === 'string' ? Number(valor.replace(',', '.')) : valor;
  if (typeof n !== 'number' || !Number.isFinite(n)) {
    throw new ErrorDeDatos('Ingresá un número.');
  }
  if (n < h.min || n > h.max) {
    throw new ErrorDeDatos(`El valor tiene que estar entre ${h.min} y ${h.max} ${h.unidadCorta}.`);
  }
  if (h.entero && !Number.isInteger(n)) {
    throw new ErrorDeDatos(`Para ${h.nombre.toLowerCase()} ingresá un número entero.`);
  }
  return n;
}

/** Valida punto de partida y meta de un hábito. */
export function validarConfiguracion(id, { puntoDePartida, meta }) {
  const partida = validarValor(id, puntoDePartida);
  const m = validarValor(id, meta);
  if (partida === m) {
    throw new ErrorDeDatos('La meta tiene que ser distinta del punto de partida.');
  }
  return { puntoDePartida: partida, meta: m };
}
