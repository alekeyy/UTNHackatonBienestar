import type { ReactNode } from 'react'
import type { V3 } from '../../habitacion/formas'

// Convención de dibujo: origen en la base, el "fondo" del objeto en -z y el frente en +z.
// rotY: 0 fondo contra pared -z · π/2 contra -x · -π/2 contra +x · π contra +z.
export interface Colocacion {
  pos: V3
  rotY: number
  escala: number
}

export interface DefinicionObjeto {
  id: string
  nombre: string
  dibujar: (variante: number) => ReactNode // variante = n.º de parte: permite variar color
  partes: Colocacion[] // se colocan todas juntas (1 parte = objeto suelto; varias = grupo, p. ej. 3 cuadros)
}

export const slot = (x: number, y: number, z: number, rotY = 0, escala = 1): Colocacion => ({ pos: [x, y, z], rotY, escala })
