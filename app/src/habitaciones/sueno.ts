import type { ConfigHabitacion } from '../habitacion/tipos'
import { fumar } from './fumar'

// Sala de prueba para el carrusel (sin datos reales todavía): atardecer lila.
const ambiente = {
  ...fumar.ambiente[3],
  paredes: '#e4dcf5', piso: '#a8809f',
  luzAmbiente: { color: '#dfe3ff', intensidad: 1.6 },
  luzPrincipal: { color: '#ffd9c8', intensidad: 8, posicion: [0, 2.0, 0] as [number, number, number] },
}

export const sueno: ConfigHabitacion = {
  id: 'sueno', dimensiones: fumar.dimensiones, props: [], ambiente: { 1: ambiente, 2: ambiente, 3: ambiente },
}
