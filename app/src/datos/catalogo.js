// Catálogo cerrado de hábitos. Ver specs/01-modulo-datos.md (rama main).
// `mejorEs` define hacia dónde tiene que ir la meta (spec 12).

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
    nombre: 'Pantalla',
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
  const texto = typeof valor === 'string' ? valor.trim().replace(',', '.') : null;
  const n = texto === null ? valor : texto === '' ? NaN : Number(texto); // Number('') daría 0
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

/** La meta va en la dirección que mejora el hábito: menos en Fumar y Pantalla, más en Sueño. */
export function mejora(id, puntoDePartida, meta) {
  return obtenerHabito(id).mejorEs === 'menos' ? meta < puntoDePartida : meta > puntoDePartida;
}

/** Valida punto de partida y meta de un hábito. */
export function validarConfiguracion(id, { puntoDePartida, meta }) {
  const partida = validarValor(id, puntoDePartida);
  const m = validarValor(id, meta);
  if (partida === m) {
    throw new ErrorDeDatos('El objetivo tiene que ser distinto de tu promedio.');
  }
  if (!mejora(id, partida, m)) {
    const lado = obtenerHabito(id).mejorEs === 'menos' ? 'menor' : 'mayor';
    throw new ErrorDeDatos(`El objetivo tiene que ser ${lado} que tu promedio.`);
  }
  return { puntoDePartida: partida, meta: m };
}
