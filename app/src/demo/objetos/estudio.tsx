import { Caja, Cil } from '../../habitacion/formas'
import { P } from '../../habitacion/paleta'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

const H = Math.PI / 2
const LIBROS = [P.verde, P.mentaOsc, P.azul, P.durazno, P.rojoLibro, P.teal, P.hoja, P.blanco]

// Escritorio largo de madera oscura con bloque de cajones. 1.8 × 0.6, tapa a 0.75 m
export const escritorio: DefinicionObjeto = {
  id: 'escritorio', nombre: 'Escritorio',
  partes: [slot(1.7, 0, 0.4, H)], // suelto en primer plano, cajones hacia la cámara
  dibujar: () => (
    <>
      <Caja p={[0, 0.725, 0]} s={[1.84, 0.055, 0.62]} c={P.maderaOscura} r={0.02} />
      <Caja p={[0, 0.66, 0.28]} s={[1.7, 0.08, 0.04]} c={P.maderaMuyOscura} r={0.01} />
      {[-0.86, 0.5].map((x) => (
        <Caja key={x} p={[x, 0.35, -0.02]} s={[0.05, 0.7, 0.5]} c={P.maderaMuyOscura} r={0.012} />
      ))}
      <Caja p={[0.65, 0.4, 0]} s={[0.4, 0.62, 0.52]} c={P.maderaMuyOscura} r={0.02} />
      {[0.55, 0.4, 0.25].map((y) => (
        <group key={y}>
          <Caja p={[0.65, y, 0.262]} s={[0.34, 0.12, 0.012]} c={P.maderaOscura} r={0.005} />
          <Caja p={[0.65, y, 0.28]} s={[0.1, 0.014, 0.02]} c={P.gris} r={0.006} />
        </group>
      ))}
    </>
  ),
}

// libros de alturas y anchos distintos; algunos inclinados
const Libros = ({ y, off }: { y: number; off: number }) => (
  <>
    {Array.from({ length: 8 }, (_, i) => {
      const k = i + off
      const w = 0.04 + ((k * 7) % 3) * 0.015
      const h = 0.17 + ((k * 5) % 4) * 0.035
      const inclinado = (k % 5) === 3
      return (
        <Caja key={i} p={[-0.7 + i * 0.1 + (inclinado ? 0.03 : 0), y + 0.02 + h / 2, 0]} s={[w, h, 0.15]}
          c={LIBROS[k % LIBROS.length]} r={0.006} rot={inclinado ? [0, 0, -0.25] : undefined} />
      )
    })}
  </>
)

// 3 tablas con libros, 1.6 m de ancho, entre 1.2 y 1.8 m. Con macetita arriba y apoyalibros.
export const estante: DefinicionObjeto = {
  id: 'estante', nombre: 'Estante',
  partes: [slot(-2.39, 0, 0.8, H)],
  dibujar: () => (
    <>
      {[1.2, 1.5, 1.8].map((y, n) => (
        <group key={y}>
          <Caja p={[0, y, 0]} s={[1.64, 0.035, 0.24]} c={P.maderaOscura} r={0.012} />
          <Libros y={y} off={n * 3} />
        </group>
      ))}
      <Caja p={[0.72, 1.935, 0]} s={[0.04, 0.18, 0.14]} c={P.verde} r={0.01} />
      <Cil p={[0.6, 1.858, 0]} r={0.05} rb={0.04} h={0.1} c={P.menta} />
      <Cil p={[0.6, 1.935, 0]} r={0.045} h={0.06} c={P.hoja} seg={6} />
    </>
  ),
}

// Pósters: panel de color con una forma low-poly (triángulo, rombo, hexágono) sobre un marco claro.
// Origen en el borde inferior: el slot da la altura (1.3 m)
const POSTERS = [
  { fondo: P.naranja, forma: P.durazno, lados: 3 },
  { fondo: P.menta, forma: P.teal, lados: 4 },
  { fondo: P.blanco, forma: P.grisOsc, lados: 3 },
  { fondo: P.hoja, forma: P.verde, lados: 6 },
]
export const cuadro: DefinicionObjeto = {
  id: 'cuadros', nombre: 'Cuadros', // grupo de 3 pósters, uno por pared libre
  partes: [slot(-2.46, 1.45, -1.5, H), slot(1.7, 1.3, -2.46), slot(-2.46, 2.12, 0.4, H)],
  dibujar: (v) => {
    const p = POSTERS[v % POSTERS.length]
    return (
      <>
        <Caja p={[0, 0.3, 0]} s={[0.5, 0.6, 0.025]} c={P.crema} r={0.008} />
        <Caja p={[0, 0.3, 0.014]} s={[0.44, 0.54, 0.008]} c={p.fondo} r={0.003} />
        <Cil p={[0, 0.3, 0.022]} r={0.15} h={0.008} c={p.forma} seg={p.lados} rot={[H, p.lados === 4 ? 0.785 : 0, 0]} />
      </>
    )
  },
}
