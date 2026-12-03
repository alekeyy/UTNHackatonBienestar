// Escenas isométricas de la intro y la ayuda, dibujadas en un canvas 2D de 1360 × 920 (spec 17).
// s: segundos desde que empezó la escena. t: reloj general, para lo que flota.
import { P } from '../mundo/paleta.ts'

export const ANCHO = 1360
export const ALTO = 920
export type Dibujo = (g: CanvasRenderingContext2D, s: number, t: number) => void

type Punto = [number, number]

const suave = (v: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, v)), 3)
const sombrear = (hex: string, k: number) =>
  '#' + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('')

// Cámara isométrica: origen en pantalla (ox, oy) y escala k en píxeles por metro.
function lienzo(g: CanvasRenderingContext2D, ox: number, oy: number, k: number) {
  const punto = (x: number, y: number, z: number): Punto => [ox + (x - z) * 0.707 * k, oy + (x + z) * 0.408 * k - y * 0.816 * k]
  const poligono = (pts: Punto[], color: string) => {
    g.fillStyle = color
    g.beginPath()
    pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)))
    g.fill()
  }
  // caja con el origen en el centro de su base: arriba clara, derecha media, izquierda oscura
  const caja = (x: number, y: number, z: number, w: number, h: number, d: number, c: string) => {
    const a = x - w / 2, A = x + w / 2, b = z - d / 2, F = z + d / 2, Y = y + h
    poligono([punto(a, y, F), punto(A, y, F), punto(A, Y, F), punto(a, Y, F)], sombrear(c, 0.72))
    poligono([punto(A, y, b), punto(A, y, F), punto(A, Y, F), punto(A, Y, b)], sombrear(c, 0.86))
    poligono([punto(a, Y, b), punto(A, Y, b), punto(A, Y, F), punto(a, Y, F)], c)
  }
  const losa = () => caja(0, -0.45, 0, 6, 0.45, 6, P.pisoGestion)
  const persona = (x: number, z: number, y = 0) => {
    const alpha = g.globalAlpha
    g.globalAlpha = alpha * 0.25
    g.fillStyle = P.sombra
    g.beginPath()
    g.ellipse(...punto(x, y, z), k * 0.34, k * 0.19, 0, 0, 7) // la sombra pisa donde está parada
    g.fill()
    g.globalAlpha = alpha
    caja(x - 0.1, y, z + 0.1, 0.16, 0.7, 0.16, P.piernas)
    caja(x + 0.1, y, z - 0.1, 0.16, 0.7, 0.16, P.piernas)
    caja(x, y + 0.68, z, 0.42, 0.85, 0.42, P.torso)
    caja(x, y + 1.53, z, 0.27, 0.45, 0.27, P.piel)
  }
  const planta = (x: number, z: number, e: number) => {
    caja(x, 0, z, 0.36 * e, 0.5 * e, 0.36 * e, P.maceta)
    ;[0.55, 0.36, 0.18].forEach((lado, i) => caja(x, (0.5 + 0.4 * i) * e, z, lado * e, (i < 2 ? 0.4 : 0.3) * e, lado * e, P.hoja))
  }
  const computadora = (x: number, z: number) => {
    caja(x, 0, z, 1.67, 0.27, 1.67, P.madera)
    caja(x, 0.27, z, 0.66, 0.1, 0.66, P.monitor)
    caja(x, 0.37, z, 1.02, 0.86, 1.02, P.monitor)
    poligono([punto(x - 0.43, 0.47, z + 0.52), punto(x + 0.43, 0.47, z + 0.52), punto(x + 0.43, 1.13, z + 0.52), punto(x - 0.43, 1.13, z + 0.52)], P.acento)
  }
  const fenix = (x: number, z: number, t: number) => {
    const y = 0.4 + Math.sin(t * 2) * 0.08
    caja(x, y, z, 0.42, 0.45, 0.42, P.torso)
    caja(x, y + 0.45, z + 0.08, 0.26, 0.28, 0.26, P.torso)
    caja(x, y + 0.52, z + 0.27, 0.1, 0.08, 0.14, P.vela)
    caja(x, y + 0.73, z + 0.08, 0.08, 0.28, 0.08, P.vela)
    caja(x - 0.45, y + 0.3, z, 0.5, 0.3, 0.3, P.maceta)
    caja(x + 0.45, y + 0.3, z, 0.5, 0.3, 0.3, P.maceta)
  }
  return { caja, losa, persona, planta, computadora, fenix }
}

// habitación a lo lejos que sube y aparece
function lejana(g: CanvasRenderingContext2D, x: number, y: number, piso: string, k: number) {
  if (k <= 0) return
  const l = lienzo(g, x, y + (1 - suave(k)) * 60, 40)
  g.globalAlpha = suave(k)
  l.caja(0, -0.8, 0, 6, 0.8, 6, piso)
  l.caja(-0.8, 0, 0.8, 1.8, 1.2, 1.8, P.bloqueLejos)
  l.caja(1.7, 0, -0.6, 0.8, 2.2, 0.8, P.bloqueLejos)
  g.globalAlpha = 1
}

export const INTRO: Dibujo[] = [
  // el piso se arma baldosa por baldosa y después baja la persona
  (g, s) => {
    const l = lienzo(g, 680, 600, 95)
    for (let diagonal = 0; diagonal < 5; diagonal++) {
      for (let a = 0; a < 3; a++) {
        const b = diagonal - a
        const k = suave((s - 0.3 - diagonal * 0.35) / 0.8)
        if (b < 0 || b > 2 || k <= 0) continue
        g.globalAlpha = k
        l.caja(-2 + a * 2, -0.45 - (1 - k) * 1.2, -2 + b * 2, 2, 0.45, 2, P.pisoGestion)
      }
    }
    const k = suave(s - 2.2)
    g.globalAlpha = k
    if (k > 0) l.persona(0, 0.3, (1 - k) * 1.5)
    g.globalAlpha = 1
  },
  // camina hacia la computadora
  (g, s) => {
    const l = lienzo(g, 680, 600, 95)
    l.losa()
    l.computadora(0.4, -1.9)
    const k = suave(s / 2.5)
    l.persona(0.3, 1.8 - k * 2.2, k < 1 ? Math.abs(Math.sin(s * 9)) * 0.05 : 0)
  },
  // sube los escalones de a uno
  (g, s) => {
    const l = lienzo(g, 680, 620, 90)
    l.losa()
    l.planta(-2.2, 2, 1)
    const escalones = [[-1.6, 1.2, 0.4], [-0.4, 0, 0.8], [0.8, -1.2, 1.2]]
    const apoyos = [[-2.3, 1.9, 0], ...escalones]
    const avance = Math.max(0, s - 1.2) / 0.9
    const paso = Math.min(3, Math.floor(avance))
    const f = paso < 3 ? suave(avance - paso) : 0
    const [a, z] = [apoyos[paso], apoyos[Math.min(3, paso + 1)]]
    const [px, pz, py] = [a[0] + (z[0] - a[0]) * f, a[1] + (z[1] - a[1]) * f, a[2] + (z[2] - a[2]) * f + Math.sin(f * Math.PI) * 0.5]
    let puesta = false
    escalones.forEach(([x, ez, alto], n) => {
      // se dibuja antes del primer escalón que queda por delante de ella
      if (!puesta && n > 0 && paso + f < n + 0.5) { l.persona(px, pz, py); puesta = true }
      l.caja(x, 0, ez, 1.1, alto * suave((s - 0.1 - n * 0.2) * 2), 1.1, P.escalon)
    })
    if (!puesta) l.persona(px, pz, py)
  },
  // aparecen las tres habitaciones a lo lejos
  (g, s) => {
    const l = lienzo(g, 680, 640, 70)
    l.losa()
    l.computadora(0.4, -1.9)
    l.persona(0.3, 0.6)
    l.planta(-2.1, 1.8, 1)
    lejana(g, 220, 520, P.fumarLejos, s * 1.2)
    lejana(g, 1140, 520, P.celularLejos, (s - 0.4) * 1.2)
    lejana(g, 680, 800, P.suenoLejos, (s - 0.8) * 1.2)
  },
]

// Una por texto de ayuda: junto a la computadora, frente a ella y con el Bene-buddy.
export const AYUDA: Dibujo[] = [
  (g) => { const l = lienzo(g, 680, 330, 85); l.losa(); l.computadora(0.4, -1.9); l.persona(1, 1) },
  (g) => { const l = lienzo(g, 680, 330, 85); l.losa(); l.computadora(0.4, -1.9); l.persona(0.37, -0.4) },
  (g, _s, t) => { const l = lienzo(g, 680, 330, 85); l.losa(); l.planta(1.9, -2.2, 1.3); l.fenix(-0.3, -0.4, t); l.persona(1.9, -0.1) },
]
