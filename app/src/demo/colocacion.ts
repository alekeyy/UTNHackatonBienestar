import type { Colocacion, DefinicionObjeto } from './objetos/tipos'

// Estrategia de colocación: dado un objeto y cuántos de su tipo ya hay, decide dónde va.
export type Colocador = (def: DefinicionObjeto, indice: number) => Colocacion

export const enSlots: Colocador = (def, indice) => def.slots[indice % def.slots.length]

// Al azar sobre el piso, dentro de la sala (margen 0.5 m). `azar` inyectable para poder testear.
export const aleatorio = (azar: () => number): Colocador => () => ({
  pos: [(azar() - 0.5) * 4, 0, (azar() - 0.5) * 4],
  rotY: azar() * Math.PI * 2,
  escala: 1,
})
