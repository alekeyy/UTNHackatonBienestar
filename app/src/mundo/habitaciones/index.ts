// Único archivo que conoce las tres habitaciones a la vez.
import type { ComponentType, ReactNode } from 'react'
import type { HabitoId } from '../../datos/useHabitos'
import type { Estado } from '../tipos'
import { Efecto as EfectoCelular } from './celular/efecto'
import { CELULAR } from './celular/objetos'
import { Personaje as Narciso } from './celular/personaje'
import { Efecto as EfectoFumar } from './fumar/efecto'
import { FUMAR } from './fumar/objetos'
import { Personaje as Fenix } from './fumar/personaje'
import { Efecto as EfectoSueno } from './sueno/efecto'
import { SUENO } from './sueno/objetos'
import { Personaje as Morfeo } from './sueno/personaje'

interface Contenido {
  objetos: Record<string, () => ReactNode>
  Personaje: ComponentType<{ estado: Estado }>
  Efecto: ComponentType<{ estado: Estado | 0 }>
}

export const CONTENIDO: Record<HabitoId, Contenido> = {
  fumar: { objetos: FUMAR, Personaje: Fenix, Efecto: EfectoFumar },
  celular: { objetos: CELULAR, Personaje: Narciso, Efecto: EfectoCelular },
  sueno: { objetos: SUENO, Personaje: Morfeo, Efecto: EfectoSueno },
}
