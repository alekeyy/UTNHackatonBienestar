import type { HabitoId } from '../datos/useHabitos'
import type { Obstaculo } from './movimiento'
import { P } from './paleta'

export type Estado = 1 | 2 | 3
export type Lugar = 'gestion' | HabitoId

export interface ObjetoSala {
  id: string // clave de OBJETOS
  pos: [number, number, number]
  rotY?: number
  escala: Partial<Record<Estado, number>> // sin entrada = no se ve en ese estado
  solido?: [number, number] // semiejes de colisión en x, z
}

export interface Sala {
  id: HabitoId
  pos: [number, number, number] // en el mundo, medidas sobre la maqueta
  piso: string
  izq: string
  der: string
  lejos: string
  humo: Record<Estado, number>
  objetos: ObjetoSala[]
}

export const ESCALA_LEJOS = 0.426
const T = 0.62 // altura de la mesa
const siempre = { 1: 1, 2: 1, 3: 1 }
const planta = (x = 1.86, z = -2.4): ObjetoSala => ({ id: 'planta', pos: [x, 0, z], escala: { 1: 0.6, 2: 1, 3: 1.4 }, solido: [0.25, 0.25] })
const masPlantas: ObjetoSala = { id: 'planta', pos: [-2.5, 0, 2.5], escala: { 3: 1 }, solido: [0.25, 0.25] }

export const SALAS: Sala[] = [
  {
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
      planta(), masPlantas,
    ],
  },
  {
    id: 'celular', pos: [4.79, 0, -6.78], piso: P.celularPiso, izq: P.celularIzq, der: P.celularDer, lejos: P.celularLejos,
    humo: { 1: 0.35, 2: 0, 3: 0 },
    objetos: [
      { id: 'escritorio', pos: [-2.3, 0, 0.3], escala: siempre, solido: [0.55, 0.95] },
      { id: 'celularPrendido', pos: [-2.3, T, 0.1], escala: { 1: 1 } },
      { id: 'celularApagado', pos: [-2.3, T, 0.7], escala: { 2: 1, 3: 0.8 } },
      { id: 'libros', pos: [-2.3, T, -0.2], escala: { 2: 1, 3: 1 } },
      { id: 'tele', pos: [-0.4, 0, -2.5], escala: { 1: 1 }, solido: [0.75, 0.25] },
      { id: 'mesita', pos: [-0.4, 0, -2.3], escala: { 2: 1, 3: 1 }, solido: [0.28, 0.28] },
      { id: 'taza', pos: [-0.4, T, -2.3], escala: { 2: 1, 3: 1 } },
      { id: 'estante', pos: [-2.6, 0, -1.9], escala: { 3: 1 }, solido: [0.25, 0.65] },
      planta(), masPlantas,
    ],
  },
  {
    id: 'sueno', pos: [-0.94, 0, 7.29], piso: P.suenoPiso, izq: P.suenoIzq, der: P.suenoDer, lejos: P.suenoLejos,
    humo: { 1: 0.35, 2: 0, 3: 0 },
    objetos: [
      { id: 'cama', pos: [-1.37, 0, 0.52], escala: siempre, solido: [0.99, 0.99] },
      { id: 'manta', pos: [-1.37, 0, 0.52], escala: { 3: 1 } },
      { id: 'pantallaSuelta', pos: [-0.9, 0.46, 0.2], escala: { 1: 1 } },
      { id: 'mesita', pos: [-0.75, 0, -2.01], escala: siempre, solido: [0.28, 0.28] },
      { id: 'vela', pos: [-0.75, T, -2.01], escala: { 2: 1, 3: 1 } },
      { id: 'pantallaSuelta', pos: [-0.75, T, -2.01], escala: { 1: 1 } },
      { id: 'libros', pos: [0.5, 0, -2.3], escala: { 3: 1 }, solido: [0.25, 0.3] },
      planta(), masPlantas,
    ],
  },
]

export const salaDe = (id: HabitoId) => SALAS.find((s) => s.id === id)!

// Con qué se interactúa en cada lugar. `punto`: dónde se para la persona. `alto`: altura del cartel.
export interface Interactivo { pos: [number, number]; punto: [number, number]; alcance: number; alto: number }
const PLANTA: Interactivo = { pos: [1.86, -2.4], punto: [1.5, -1.5], alcance: 1.6, alto: 0.1 }
export const COMPUTADORA: Interactivo = { pos: [0.37, -2.03], punto: [0.37, -0.75], alcance: 2.2, alto: 2.1 }
export const interactivo = (l: Lugar) => (l === 'gestion' ? COMPUTADORA : PLANTA)

export function obstaculos(l: Lugar, estado: Estado): Obstaculo[] {
  if (l === 'gestion') return [{ x: COMPUTADORA.pos[0], z: COMPUTADORA.pos[1], ax: 0.84, az: 0.84 }]
  return salaDe(l).objetos.filter((o) => o.solido && o.escala[estado])
    .map((o) => ({ x: o.pos[0], z: o.pos[2], ax: o.solido![0], az: o.solido![1] }))
}
