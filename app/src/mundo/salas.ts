import { LADO, puntoDeEntrada, puntoDeRegreso } from './movimiento.ts'
import type { Obstaculo, ZonaEntrada } from './movimiento.ts'
import { SALA as celular } from './habitaciones/celular/sala.ts'
import { SALA as fumar } from './habitaciones/fumar/sala.ts'
import { SALA as sueno } from './habitaciones/sueno/sala.ts'
import type { HabitoId } from '../datos/useHabitos'
import type { Estado, Lugar, Sala } from './tipos'

export type { Estado, Lugar, ObjetoSala, Sala } from './tipos'

export const ESCALA_LEJOS = 0.426
export const SALAS: Sala[] = [fumar, celular, sueno]

export const salaDe = (id: HabitoId) => SALAS.find((s) => s.id === id)!

// Spec 27: punto donde la persona llega para entrar a cada habitación, sobre el borde de la sala de gestión.
export const ZONAS: ZonaEntrada<HabitoId>[] = SALAS.map((s) => {
  const [x, z] = puntoDeEntrada(s.pos[0], s.pos[2])
  return { id: s.id, x, z }
})

/** Salida de una habitación: la esquina que mira a la sala de gestión (abajo en Fumar, izquierda en Pantalla, derecha en Sueño). */
export function salidaDe(id: HabitoId): ZonaEntrada<Lugar> {
  const { pos } = salaDe(id)
  const [x, z] = puntoDeEntrada(-Math.sign(pos[0]) * LADO, -Math.sign(pos[2]) * LADO)
  return { id: 'gestion', x, z }
}
export const zonasDe = (l: Lugar): ZonaEntrada<Lugar>[] => (l === 'gestion' ? ZONAS : [salidaDe(l)])

/** Dónde aparece la persona al llegar a un lugar. `ultima`: la última habitación visitada. */
export function inicioEn(l: Lugar, ultima: HabitoId | null): [number, number] {
  if (l !== 'gestion') return puntoDeRegreso(salidaDe(l))
  return ultima ? puntoDeRegreso(ZONAS.find((z) => z.id === ultima)!) : [0.2, 0.9]
}

// Con qué se interactúa en cada lugar. `punto`: dónde se para la persona. `alto`: altura del cartel.
export interface Interactivo { pos: [number, number]; punto: [number, number]; alcance: number; alto: number }
export const PERSONAJE: Interactivo = { pos: [1.4, -0.7], punto: [1.7, 0.2], alcance: 1.6, alto: 0.1 }
export const COMPUTADORA: Interactivo = { pos: [0.37, -2.03], punto: [0.37, -0.75], alcance: 2.2, alto: 2.1 }
export const interactivo = (l: Lugar) => (l === 'gestion' ? COMPUTADORA : PERSONAJE)

export function obstaculos(l: Lugar, estado: Estado): Obstaculo[] {
  if (l === 'gestion') return [{ x: COMPUTADORA.pos[0], z: COMPUTADORA.pos[1], ax: 0.84, az: 0.84 }]
  const personaje = { x: PERSONAJE.pos[0], z: PERSONAJE.pos[1], ax: 0.3, az: 0.3 }
  return [personaje, ...salaDe(l).objetos.filter((o) => o.solido && o.escala[estado])
    .map((o) => ({ x: o.pos[0], z: o.pos[2], ax: o.solido![0], az: o.solido![1] }))]
}
