import type { ConfigHabitacion } from '../habitacion/tipos'
import { fumar } from '../habitaciones/fumar'
import { sueno } from '../habitaciones/sueno'
import { celular } from '../habitaciones/celular'
import { hoy } from './datos/repositorio'
import type { Registro } from './datos/repositorio'

export type SalaId = 'fumar' | 'sueno' | 'celular'

// Una sala del carrusel. Para sumar otra: agregar una entrada acá (y su config en habitaciones/).
export interface SalaDef {
  id: SalaId
  nombre: string
  unidad: string // lo que se carga cada día
  paso: number // incremento del selector de valor
  config: ConfigHabitacion
  fondo: [string, string] // degradé de fondo (arriba, abajo)
  editable: boolean // true: el panel de objetos la edita; false: sala de prueba con objetos fijos
  preset: string[] // ids de objetos de una sala de prueba
  piso: string // id de PISOS de una sala de prueba
  datosIniciales: Registro[]
}

export const SALAS: SalaDef[] = [
  {
    id: 'fumar', nombre: 'Fumar', unidad: 'Cigarrillos', paso: 1, config: fumar, fondo: ['#adecd9', '#5aa7b0'],
    editable: true, preset: [], piso: 'original',
    datosIniciales: [12, 10, 11, 8, 9, 6, 5].map((valor, i) => ({ fecha: hoy(i + 1), valor })), // usuario con datos
  },
  {
    id: 'sueno', nombre: 'Sueño', unidad: 'Horas dormidas', paso: 0.5, config: sueno, fondo: ['#d4c8f2', '#6f78b8'],
    editable: false, preset: ['cama', 'mesita', 'estante', 'cuadros', 'escritorio', 'plantas', 'alfombra'], piso: 'original',
    datosIniciales: [], // usuario nuevo: sala cerrada
  },
  {
    id: 'celular', nombre: 'Celular', unidad: 'Horas de pantalla', paso: 0.5, config: celular, fondo: ['#ffe6bf', '#e8997b'],
    editable: false, preset: ['escritorio', 'libro', 'tazas', 'plantas', 'sofa', 'estante', 'cuadros'], piso: 'baldosas',
    datosIniciales: [],
  },
]
