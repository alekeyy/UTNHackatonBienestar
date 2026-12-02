import { CanvasTexture, SRGBColorSpace } from 'three'
import { P } from '../habitacion/paleta'

// Un tipo de piso = una textura generada + el lado (m) del cuadrado que cubre. textura null = piso original.
export interface PisoDef {
  id: string
  nombre: string
  tamano: number
  textura: (() => CanvasTexture) | null
}

const N = 512

function pintar(f: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = N
  f(canvas.getContext('2d')!)
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  return t
}

const TABLAS = [P.piso, '#b8764f', '#c98760', '#b36f4a']
const madera = () => pintar((c) => {
  const h = N / 10
  for (let i = 0; i < 10; i++) {
    c.fillStyle = TABLAS[i % TABLAS.length]
    c.fillRect(0, i * h, N, h)
    c.fillStyle = P.pisoLinea
    c.fillRect(0, i * h, N, 3)
    c.fillRect(((i * 211) % 400) + 40, i * h, 3, h) // junta, desfasada por fila
  }
})

const baldosas = () => pintar((c) => {
  const t = N / 8
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    c.fillStyle = (i + j) % 2 ? P.mentaOsc : P.pared
    c.fillRect(i * t, j * t, t, t)
  }
  c.fillStyle = P.cremaOsc // junta
  for (let k = 0; k <= 8; k++) { c.fillRect(0, k * t - 1, N, 3); c.fillRect(k * t - 1, 0, 3, N) }
})

// 4 bloques de color como en la referencia
const alfombra = () => pintar((c) => {
  const m = N / 2
  const col = [P.verde, P.naranja, P.amarillo, P.naranja]
  col.forEach((k, i) => { c.fillStyle = k; c.fillRect((i % 2) * m, Math.floor(i / 2) * m, m, m) })
})

export const PISOS: PisoDef[] = [
  { id: 'original', nombre: 'Original', tamano: 5, textura: null },
  { id: 'madera', nombre: 'Tablas', tamano: 5, textura: madera },
  { id: 'baldosas', nombre: 'Baldosas', tamano: 5, textura: baldosas },
  { id: 'alfombra', nombre: 'Alfombra', tamano: 2.4, textura: alfombra },
]
