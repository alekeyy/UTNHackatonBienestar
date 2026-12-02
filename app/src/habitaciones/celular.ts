import type { ConfigHabitacion } from '../habitacion/tipos'
import { fumar } from './fumar'

// Sala de prueba para el carrusel (sin datos reales todavía): menta con piso claro.
const ambiente = { ...fumar.ambiente[3], paredes: '#d8f3e8', piso: '#d9a56b' }

export const celular: ConfigHabitacion = {
  id: 'celular', dimensiones: fumar.dimensiones, props: [], ambiente: { 1: ambiente, 2: ambiente, 3: ambiente },
}
