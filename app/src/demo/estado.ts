import { useReducer } from 'react'
import { aleatorio, enPartes } from './colocacion'
import type { Colocador } from './colocacion'
import { porId } from './objetos/registro'
import type { Colocacion } from './objetos/tipos'

export interface Item {
  uid: number
  tipo: string
  variante: number // n.º de parte dentro del grupo
  col: Colocacion
}

export interface EstadoDemo {
  items: Item[]
  piso: string // id de PISOS
  ocultarBase: boolean // oculta los props originales de la habitación (y la ventana)
  siguiente: number
}

export type Accion =
  | { t: 'alternar'; tipo: string } // pone el objeto si no está, lo saca si está: nunca hay dos del mismo tipo
  | { t: 'vaciar' }
  | { t: 'escena'; ids: string[] }
  | { t: 'aleatorizar'; azar: () => number }
  | { t: 'piso'; id: string }
  | { t: 'base' }

export const inicial: EstadoDemo = { items: [], piso: 'original', ocultarBase: true, siguiente: 1 } // base oculta: sus objetos se agregan desde el panel

// Items de los tipos dados (todas sus partes), con uid desde `desde`. Pura: sirve también para las salas de prueba.
export function armarItems(ids: string[], desde = 1, colocar: Colocador = enPartes): Item[] {
  let uid = desde
  return ids.flatMap((tipo) => {
    const def = porId(tipo)
    return def ? def.partes.map((_, variante) => ({ uid: uid++, tipo, variante, col: colocar(def, variante) })) : []
  })
}

export function reducir(s: EstadoDemo, a: Accion): EstadoDemo {
  switch (a.t) {
    case 'alternar': {
      if (s.items.some((i) => i.tipo === a.tipo)) return { ...s, items: s.items.filter((i) => i.tipo !== a.tipo) }
      const nuevos = armarItems([a.tipo], s.siguiente)
      return { ...s, items: [...s.items, ...nuevos], siguiente: s.siguiente + nuevos.length }
    }
    case 'vaciar': return { ...s, items: [] }
    case 'escena': {
      const items = armarItems(a.ids)
      return { ...s, items, siguiente: items.length + 1 }
    }
    case 'aleatorizar': {
      const al = aleatorio(a.azar)
      return { ...s, items: s.items.map((i) => ({ ...i, col: al(porId(i.tipo)!, i.variante) })) }
    }
    case 'piso': return { ...s, piso: a.id }
    case 'base': return { ...s, ocultarBase: !s.ocultarBase }
  }
}

export const useDemo = () => useReducer(reducir, inicial)
