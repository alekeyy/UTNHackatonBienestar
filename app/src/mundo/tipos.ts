import type { HabitoId } from '../datos/useHabitos'

export type Estado = 1 | 2 | 3
export type Lugar = 'gestion' | HabitoId

export interface ObjetoSala {
  id: string // clave del catálogo de su habitación (objetos/)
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

