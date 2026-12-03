// Objetivos recomendados para quien no sabe cuál elegir. Ver specs/15-navegacion-y-recomendaciones.md (rama main).
import { obtenerHabito, mejora } from './catalogo.js';

const GRUPOS = [
  { id: 'poquito', nombre: 'De a poquito', detalle: 'Un cambio chico, casi sin notarlo.' },
  { id: 'ritmo', nombre: 'A buen ritmo', detalle: 'Se siente, sin dar vuelta tu rutina.' },
  { id: 'todo', nombre: 'Con todo', detalle: 'Un cambio grande en tu día a día.' },
];

const TOPE_SUENO = 9; // no recomendamos dormir más que esto

// Un cálculo por grupo, en el mismo orden que GRUPOS.
const METAS = {
  fumar: [(p) => p - 1, (p) => p * 0.75, (p) => p * 0.5],
  celular: [(p) => p - 0.5, (p) => p * 0.75, (p) => p * 0.5],
  sueno: [(p) => p + 0.5, (p) => p + 1, (p) => p + 2].map((f) => (p) => Math.min(TOPE_SUENO, f(p))),
};

/** Hasta 3 grupos con su meta. Los que no mejoran o repiten la meta de otro no se muestran. */
export function recomendar(id, promedio) {
  const h = obtenerHabito(id);
  const paso = h.entero ? 1 : 0.5;
  const vistas = new Set();
  return GRUPOS.map((g, i) => ({ ...g, meta: Math.floor(METAS[id][i](promedio) / paso) * paso })).filter(({ meta }) => {
    if (!mejora(id, promedio, meta) || meta < h.min || meta > h.max || vistas.has(meta)) return false;
    vistas.add(meta);
    return true;
  });
}
