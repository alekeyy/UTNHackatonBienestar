import { useReducer } from 'react'
import { aleatorio, enSlots } from './colocacion'
import { porId } from './objetos/registro'
import type { Colocacion } from './objetos/tipos'

export interface Item {
  uid: number
  tipo: string
  variante: number
  col: Colocacion
}

export interface EstadoDemo {
  items: Item[]
  piso: string // id de PISOS
  ocultarBase: boolean // oculta los props originales de la habitación
  siguiente: number
}

export type Accion =
  | { t: 'agregar'; tipo: string }
  | { t: 'quitarUltimo' }
  | { t: 'vaciar' }
  | { t: 'escena'; ids: string[] }
  | { t: 'aleatorizar'; azar: () => number }
  | { t: 'piso'; id: string }
  | { t: 'base' }

export const inicial: EstadoDemo = { items: [], piso: 'original', ocultarBase: true, siguiente: 1 } // base oculta: sus objetos se agregan desde el panel

export function reducir(s: EstadoDemo, a: Accion): EstadoDemo {
  switch (a.t) {
    case 'agregar': {
      const def = porId(a.tipo)
      if (!def) return s
      const variante = s.items.filter((i) => i.tipo === a.tipo).length
      const item: Item = { uid: s.siguiente, tipo: a.tipo, variante, col: enSlots(def, variante) }
      return { ...s, items: [...s.items, item], siguiente: s.siguiente + 1 }
    }
    case 'quitarUltimo': return { ...s, items: s.items.slice(0, -1) }
    case 'vaciar': return { ...s, items: [] }
    case 'escena': return a.ids.reduce<EstadoDemo>((acc, tipo) => reducir(acc, { t: 'agregar', tipo }), { ...s, items: [] })
    case 'aleatorizar': {
      const al = aleatorio(a.azar)
      return { ...s, items: s.items.map((i) => ({ ...i, col: al(porId(i.tipo)!, i.variante) })) }
    }
    case 'piso': return { ...s, piso: a.id }
    case 'base': return { ...s, ocultarBase: !s.ocultarBase }
  }
}

export const useDemo = () => useReducer(reducir, inicial)
