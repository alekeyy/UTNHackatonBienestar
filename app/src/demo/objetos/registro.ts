import { primitivas } from '../../habitacion/Primitivas'
import { cama, mesita } from './dormitorio'
import { heladera, cocina } from './cocina'
import { escritorio, estante, cuadro } from './estudio'
import { legado } from './legado'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

// Grupos: un botón coloca todas las partes juntas (nunca hay dos del mismo tipo).
const tazas: DefinicionObjeto = {
  id: 'tazas', nombre: 'Tazas', dibujar: primitivas.taza,
  partes: [slot(1.7, 0.75, 0.6), slot(-2.39, 1.2175, 0.3)], // escritorio + estante
}

const plantas: DefinicionObjeto = {
  id: 'plantas', nombre: 'Plantas', dibujar: primitivas.planta,
  partes: [slot(2.0, 0, -1.9), slot(-2.1, 0, 2.1), slot(1.7, 0.75, 1.1, 0, 0.3)], // esquina, esquina y escritorio
}

// Para sumar un objeto: crear su DefinicionObjeto y agregarlo acá. UI, estado y render no cambian.
export const OBJETOS: DefinicionObjeto[] = [cama, mesita, estante, escritorio, cuadro, tazas, plantas, heladera, cocina, ...legado]

// Una escena armada para comparar con la imagen de referencia.
export const ESCENA_REFERENCIA = ['alfombra', 'cama', 'mesita', 'estante', 'escritorio', 'cuadros', 'tazas', 'plantas', 'heladera', 'cocina', 'libro']

export const porId = (id: string) => OBJETOS.find((o) => o.id === id)
