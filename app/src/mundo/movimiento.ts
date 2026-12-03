// Movimiento sobre una plataforma cuadrada. Puro: se prueba en tests/movimiento.test.js.
import type { Lugar } from './salas'

export interface Obstaculo { x: number; z: number; ax: number; az: number } // centro y semiejes

export const LADO = 6 // m, lado de toda plataforma
const RADIO = 0.28
const LIMITE = LADO / 2 - RADIO

const recortar = (v: number) => Math.max(-LIMITE, Math.min(LIMITE, v))
const choca = (x: number, z: number, obs: Obstaculo[]) =>
  obs.some((o) => Math.abs(x - o.x) < o.ax + RADIO && Math.abs(z - o.z) < o.az + RADIO)

/** Teclas → dirección unitaria en el suelo, relativa a la pantalla: arriba es (-1,-1), derecha es (1,-1). */
export function direccion(arriba: number, derecha: number): [number, number] {
  const x = derecha - arriba, z = -derecha - arriba
  const n = Math.hypot(x, z) || 1
  return [x / n, z / n]
}

/** Avanza eje por eje: al chocar contra un objeto se desliza por su borde. */
export function mover(x: number, z: number, dx: number, dz: number, obs: Obstaculo[]): [number, number] {
  const libres = choca(x, z, obs) ? [] : obs // si un objeto apareció encima, se puede salir
  const nx = choca(recortar(x + dx), z, libres) ? x : recortar(x + dx)
  const nz = choca(nx, recortar(z + dz), libres) ? z : recortar(z + dz)
  return [nx, nz]
}

// Spec 20: solo desde la sala de gestión se elige una habitación abierta, y no con un pop-up o un viaje en curso.
export const puedeElegirHabitacion = ({ abierta, lugar, bloqueado }: { abierta: boolean; lugar: Lugar; bloqueado: boolean }) =>
  abierta && lugar === 'gestion' && !bloqueado
