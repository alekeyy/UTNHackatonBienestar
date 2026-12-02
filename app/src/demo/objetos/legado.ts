import { primitivas } from '../../habitacion/Primitivas'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

// Los props originales de fumar.ts, ahora como objetos agregables. Slots elegidos para no chocar con los nuevos
// (mesa al centro-fondo, sofá contra la pared +z; lo chico sobre la mesa y, en 2.º slot, sobre el escritorio).
const def = (id: string, nombre: string, slots: DefinicionObjeto['slots']): DefinicionObjeto =>
  ({ id, nombre, dibujar: primitivas[id], slots })

export const legado: DefinicionObjeto[] = [
  def('alfombra', 'Alfombra', [slot(0.5, 0, 0.3, 0, 0.8)]),
  def('mesa', 'Mesa', [slot(0, 0, -0.8), slot(0.5, 0, 1.0)]),
  def('sofa', 'Sofá', [slot(0, 0, 2.0, Math.PI), slot(-0.5, 0, 2.0, Math.PI)]),
  def('libro', 'Libro', [slot(-0.6, 0.75, -2.15), slot(-0.3, 0.75, -0.8)]),
  def('ceniceroLleno', 'Cenicero lleno', [slot(0.35, 0.75, -0.8), slot(0.2, 0.75, -2.15)]),
  def('ceniceroVacio', 'Cenicero vacío', [slot(0.35, 0.75, -0.8), slot(0.2, 0.75, -2.15)]),
  def('atados', 'Atados', [slot(-0.35, 0.75, -0.75), slot(0.9, 0.75, -2.15)]),
]
