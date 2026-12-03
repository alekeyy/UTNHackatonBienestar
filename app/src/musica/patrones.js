// Qué suena en cada estado (specs/26-musica-por-estado.md). Puro: sin audio ni React.

/** Un loop = 4 compases de 16 semicorcheas. */
export const PASOS = 64;

/** Estado que suena en la sala de gestión y en una habitación cerrada: el neutro. */
export const ESTADO_NEUTRO = 2;

export const MUSICA_POR_ESTADO = {
  1: {
    tempo: 70, acordes: ['Am(add9)', 'Fmaj7', 'Dm7', 'E7'],
    notas: [['A3', 'C4', 'E4', 'B4'], ['F3', 'A3', 'C4', 'E4'], ['D3', 'F3', 'A3', 'C4'], ['E3', 'G#3', 'B3', 'D4']],
    pasosArpegio: [8], ordenArpegio: [2], duracionArpegio: 8,
    pasosBajo: [], duracionBajo: 16,
    intensidad: 0.45, intensidadBajo: 0, filtro: 1200, reverb: 0.5,
  },
  2: {
    tempo: 85, acordes: ['Csus2', 'Am7', 'Fmaj7', 'Gsus4'],
    notas: [['C3', 'G3', 'D4', 'G4'], ['A2', 'E3', 'G3', 'C4'], ['F3', 'C4', 'E4', 'A4'], ['G3', 'C4', 'D4', 'F4']],
    pasosArpegio: [0, 4, 8, 12], ordenArpegio: [0, 1, 2, 3], duracionArpegio: 4,
    pasosBajo: [0], duracionBajo: 16,
    intensidad: 0.55, intensidadBajo: 0.35, filtro: 2200, reverb: 0.38,
  },
  3: {
    tempo: 100, acordes: ['Cmaj7', 'G/B', 'Am7', 'F'],
    notas: [['C4', 'E4', 'G4', 'B4'], ['B3', 'D4', 'G4'], ['A3', 'C4', 'E4', 'G4'], ['F3', 'A3', 'C4', 'F4']],
    pasosArpegio: [0, 2, 4, 6, 8, 10, 12, 14], ordenArpegio: [0, 1, 2, 3, 2, 1, 3, 2], duracionArpegio: 3,
    pasosBajo: [0, 6, 8, 12], duracionBajo: 4,
    intensidad: 0.65, intensidadBajo: 0.5, filtro: 3800, reverb: 0.28,
  },
};

const SEMITONOS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** 'A3' → 57 (número MIDI). */
export function midiDeNota(nota) {
  const [, letra, alteracion, octava] = /^([A-G])(#?)(-?\d)$/.exec(nota);
  return 12 * (Number(octava) + 1) + SEMITONOS[letra] + (alteracion ? 1 : 0);
}

/** 69 → 440 Hz. */
export const frecuenciaDeMidi = (midi) => 440 * 2 ** ((midi - 69) / 12);

/** Raíz del acorde llevada a la octava 2 (MIDI 36 a 47), para que el bajo no quede inaudible ni tape. */
function bajoDe(nota) {
  let midi = midiDeNota(nota);
  while (midi >= 48) midi -= 12;
  while (midi < 36) midi += 12;
  return midi;
}

/**
 * Notas del loop de un estado. Cada una: paso (0–63), duración en semicorcheas, notas MIDI, capa e intensidad (0–1).
 * @param {1|2|3} estado
 */
export function armarPatron(estado) {
  const m = MUSICA_POR_ESTADO[estado];
  return m.notas.flatMap((acorde, compas) => {
    const inicio = compas * 16;
    const agudas = acorde.map((n) => midiDeNota(n) + 12);
    return [
      { paso: inicio, duracion: 16, notas: acorde.map(midiDeNota), capa: 'acordes', intensidad: m.intensidad * 0.75 },
      ...m.pasosArpegio.map((p, i) => ({
        paso: inicio + p, duracion: m.duracionArpegio, capa: 'arpegio',
        notas: [agudas[m.ordenArpegio[i % m.ordenArpegio.length] % agudas.length]],
        intensidad: m.intensidad * (i % 4 ? 0.8 : 1),
      })),
      ...m.pasosBajo.map((p) => ({ paso: inicio + p, duracion: m.duracionBajo, notas: [bajoDe(acorde[0])], capa: 'bajo', intensidad: m.intensidadBajo })),
    ];
  });
}

/**
 * Qué estado suena según a dónde mira la cámara.
 * @param {string} lugar  'gestion' o el id de un hábito
 * @param {{ estado: number, abierta: boolean } | undefined} sala
 */
export function estadoMusical(lugar, sala) {
  if (lugar === 'gestion' || !sala?.abierta) return ESTADO_NEUTRO;
  return sala.estado;
}
