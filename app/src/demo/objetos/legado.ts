import { primitivas } from '../../habitacion/Primitivas'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

// Los props originales de fumar.ts, ahora como objetos agregables. Slots elegidos para no chocar con los nuevos
// (vista isométrica: lo chico va sobre el escritorio suelto).
const def = (id: string, nombre: string, parte: DefinicionObjeto['partes'][number]): DefinicionObjeto =>
  ({ id, nombre, dibujar: primitivas[id], partes: [parte] })

export const legado: DefinicionObjeto[] = [
  def('alfombra', 'Alfombra', slot(0.2, 0, 0.3, 0, 0.8)),
  def('mesa', 'Mesa', slot(0, 0, -0.8)),
  def('sofa', 'Sofá', slot(0.9, 0, -1.55)),
  def('libro', 'Libro', slot(1.7, 0.75, -0.25)),
  def('ceniceroLleno', 'Cenicero lleno', slot(1.7, 0.75, 0.3)),
  def('ceniceroVacio', 'Cenicero vacío', slot(1.7, 0.75, 0.3)),
  def('atados', 'Atados', slot(1.7, 0.75, 0.05)),
]
