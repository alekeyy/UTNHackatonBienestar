import { primitivas } from '../../habitacion/Primitivas'
import { cama, mesita } from './dormitorio'
import { heladera, cocina } from './cocina'
import { escritorio, estante, cuadro } from './estudio'
import { legado } from './legado'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

const taza: DefinicionObjeto = {
  id: 'taza', nombre: 'Taza', dibujar: primitivas.taza,
  slots: [slot(-0.5, 0.75, -2.15), slot(-2.39, 1.215, 0.3), slot(0.6, 0.75, -2.2), slot(-2.25, 0.5, -0.35)],
}

const planta: DefinicionObjeto = {
  id: 'planta', nombre: 'Planta', dibujar: primitivas.planta,
  slots: [slot(2.0, 0, 2.0), slot(-2.0, 0, -2.0), slot(0.2, 0.75, -2.15, 0, 0.3), slot(-2.0, 0, 2.0, 0, 0.8)],
}

// Para sumar un objeto: crear su DefinicionObjeto y agregarlo acá. UI, estado y render no cambian.
export const OBJETOS: DefinicionObjeto[] = [cama, mesita, estante, escritorio, cuadro, taza, planta, heladera, cocina, ...legado]

// Una escena armada para comparar con la imagen de referencia.
export const ESCENA_REFERENCIA = ['alfombra', 'cama', 'mesita', 'estante', 'escritorio', 'cuadro', 'cuadro', 'cuadro', 'taza', 'taza', 'planta', 'planta', 'heladera', 'cocina', 'libro']

export const porId = (id: string) => OBJETOS.find((o) => o.id === id)
