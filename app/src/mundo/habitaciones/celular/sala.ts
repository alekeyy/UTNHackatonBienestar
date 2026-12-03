import { P } from '../../paleta.ts'
import type { Sala } from '../../tipos'

const T = 0.62 // altura de la mesa
const siempre = { 1: 1, 2: 1, 3: 1 }

export const SALA: Sala = {
  id: 'celular', pos: [4.79, 0, -6.78], piso: P.celularPiso, izq: P.celularIzq, der: P.celularDer, lejos: P.celularLejos,
  humo: { 1: 0, 2: 0, 3: 0 }, // su efecto está en Efectos.tsx
  objetos: [
    { id: 'escritorio', pos: [-2.3, 0, 0.3], escala: siempre, solido: [0.55, 0.95] },
    { id: 'celularPrendido', pos: [-2.3, T, 0.1], escala: { 1: 1 } },
    { id: 'celularApagado', pos: [-2.3, T, 0.7], escala: { 2: 1, 3: 0.8 } },
    { id: 'libros', pos: [-2.3, T, -0.2], escala: { 2: 1, 3: 1 } },
    { id: 'tele', pos: [-0.4, 0, -2.5], escala: { 1: 1 }, solido: [0.75, 0.25] },
    { id: 'mesita', pos: [-0.4, 0, -2.3], escala: { 2: 1, 3: 1 }, solido: [0.28, 0.28] },
    { id: 'taza', pos: [-0.4, T, -2.3], escala: { 2: 1, 3: 1 } },
    { id: 'estante', pos: [-2.6, 0, -1.9], escala: { 3: 1 }, solido: [0.25, 0.65] },
    { id: 'planta', pos: [1.86, 0, -2.4], escala: { 1: 0.6, 2: 1, 3: 1.4 }, solido: [0.25, 0.25] },
    { id: 'planta', pos: [-2.5, 0, 2.5], escala: { 3: 1 }, solido: [0.25, 0.25] },
  ],
}
