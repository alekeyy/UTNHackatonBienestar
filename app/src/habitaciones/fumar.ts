import type { AmbienteEstado, ConfigHabitacion } from '../habitacion/tipos'
import { P } from '../habitacion/paleta'

const T = 0.75 // altura de la mesa
const todos = [1, 2, 3] as const

// Luz y colores iguales en los 3 estados: el estado se comunica con la capa de humo (habitacion/Humo.tsx) y con los props.
const ambiente: AmbienteEstado = {
  paredes: P.pared, piso: P.piso,
  luzAmbiente: { color: '#fff6e8', intensidad: 1.7 },
  luzPrincipal: { color: '#ffe9c4', intensidad: 9, posicion: [0, 2.0, 0] },
  niebla: { color: '#fff1d6', densidad: 0 },
  ventana: { apertura: 1, cielo: '#8fd3ff' },
}

export const fumar: ConfigHabitacion = {
  id: 'fumar',
  dimensiones: { ancho: 5, alto: 2.8, profundidad: 5 },
  ambiente: { 1: ambiente, 2: ambiente, 3: ambiente },
  humo: { 1: 1, 2: 0.4, 3: 0 },
  props: [
    { id: 'alfombra', modelo: 'primitiva:alfombra', posicion: [0, 0, 0.2], estados: [...todos] },
    { id: 'mesa', modelo: 'primitiva:mesa', posicion: [0, 0, -0.8], estados: [...todos] },
    { id: 'sofa', modelo: 'primitiva:sofa', posicion: [-2.0, 0, 0.6], rotacion: [0, Math.PI / 2, 0], estados: [...todos] },
    { id: 'cenicero-lleno', modelo: 'primitiva:ceniceroLleno', posicion: [0.35, T, -0.8], estados: [1] },
    { id: 'atados', modelo: 'primitiva:atados', posicion: [-0.35, T, -0.75], estados: [1] },
    { id: 'cenicero-vacio', modelo: 'primitiva:ceniceroVacio', posicion: [0.35, T, -0.8], estados: [2] },
    { id: 'libro', modelo: 'primitiva:libro', posicion: [-0.3, T, -0.8], estados: [2, 3] },
    { id: 'taza', modelo: 'primitiva:taza', posicion: [0.35, T, -0.8], estados: [3] },
    { id: 'planta-1', modelo: 'primitiva:planta', posicion: [-2.0, 0, -2.0], estados: [3] },
    { id: 'planta-2', modelo: 'primitiva:planta', posicion: [2.0, 0, -2.0], escala: 1.2, estados: [3] },
    { id: 'planta-3', modelo: 'primitiva:planta', posicion: [2.0, 0, 1.9], escala: 0.8, estados: [3] },
  ],
}
