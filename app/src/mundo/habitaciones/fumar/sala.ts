import { P } from '../../paleta.ts'
import type { Sala } from '../../tipos'

const T = 0.62 // altura de la mesa
const siempre = { 1: 1, 2: 1, 3: 1 }

export const SALA: Sala = {
  id: 'fumar', pos: [-5.07, 0, -6.85], piso: P.fumarPiso, izq: P.fumarIzq, der: P.fumarDer, lejos: P.fumarLejos,
  humo: { 1: 0.8, 2: 0.25, 3: 0 },
  objetos: [
    { id: 'sillon', pos: [-2.3, 0, 0.6], escala: siempre, solido: [0.5, 0.9] },
    { id: 'mesa', pos: [-0.4, 0, -1.6], escala: siempre, solido: [0.75, 0.55] },
    { id: 'ceniceroLleno', pos: [-0.1, T, -1.5], escala: { 1: 1 } },
    { id: 'atados', pos: [-0.85, T, -1.6], escala: { 1: 1 } },
    { id: 'ceniceroVacio', pos: [-0.1, T, -1.5], escala: { 2: 1 } },
    { id: 'taza', pos: [-0.1, T, -1.5], escala: { 3: 1 } },
    { id: 'libros', pos: [-0.75, T, -1.6], escala: { 2: 1, 3: 1 } },
    { id: 'planta', pos: [1.86, 0, -2.4], escala: { 1: 0.6, 2: 1, 3: 1.4 }, solido: [0.25, 0.25] },
    { id: 'planta', pos: [-2.5, 0, 2.5], escala: { 3: 1 }, solido: [0.25, 0.25] },
  ],
}
