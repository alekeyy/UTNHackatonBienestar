import { P } from '../../paleta.ts'
import type { Sala } from '../../tipos'

const siempre = { 1: 1, 2: 1, 3: 1 }

export const SALA: Sala = {
  id: 'sueno', pos: [-0.94, 0, 7.29], piso: P.suenoPiso, izq: P.suenoIzq, der: P.suenoDer, lejos: P.suenoLejos,
  humo: { 1: 0, 2: 0, 3: 0 }, // su efecto está en Efectos.tsx
  objetos: [
    { id: 'cama', pos: [-1.37, 0, 0.52], escala: siempre, solido: [0.99, 0.99] },
    { id: 'manta', pos: [-1.37, 0, 0.52], escala: { 3: 1 } },
    { id: 'pantallaSuelta', pos: [-0.9, 0.46, 0.2], escala: { 1: 1 } },
    { id: 'libros', pos: [0.5, 0, -2.3], escala: { 3: 1 }, solido: [0.25, 0.3] },
    { id: 'ventanaNoche', pos: [-1.37, 1.3, -2.97], escala: { 1: 1 } },
    { id: 'ventanaEstrellas', pos: [-1.37, 1.3, -2.97], escala: { 2: 1 } },
    { id: 'ventanaAmanecer', pos: [-1.37, 1.3, -2.97], escala: { 3: 1 } },
    { id: 'despertadorSonando', pos: [-0.4, 0, -2.3], escala: { 1: 1 }, solido: [0.36, 0.2] },
    { id: 'despertador', pos: [-0.4, 0, -2.3], escala: { 2: 1, 3: 1 }, solido: [0.25, 0.15] },
    { id: 'planta', pos: [1.86, 0, -2.4], escala: { 1: 0.6, 2: 1, 3: 1.4 }, solido: [0.25, 0.25] },
    { id: 'planta', pos: [-2.5, 0, 2.5], escala: { 3: 1 }, solido: [0.25, 0.25] },
  ],
}
