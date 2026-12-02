import type { ReactNode } from 'react'
import { Caja, Cil, Elip } from './formas'
import { P } from './paleta'

const colillas: [number, number][] = [[0.02, 0.01], [-0.03, 0.03], [0.04, -0.03], [-0.02, -0.04], [0.0, 0.05]]

// Hojas alrededor del tallo: cada una es un elipsoide aplanado inclinado hacia afuera.
const Hojas = ({ n, y, largo, ancho, inclinacion, giro = 0, c }: {
  n: number; y: number; largo: number; ancho: number; inclinacion: number; giro?: number; c: string[]
}) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <group key={i} position={[0, y, 0]} rotation={[0, giro + (i * Math.PI * 2) / n, 0]}>
        <group position={[0, 0, largo * 0.8]} rotation={[-inclinacion, 0, 0]}>
          <Elip p={[0, 0, 0]} s={[ancho, 0.012, largo]} c={c[i % c.length]} />
        </group>
      </group>
    ))}
  </>
)

// Origen en la base, 1 unidad = 1 m. Colores: ver paleta.ts.
export const primitivas: Record<string, () => ReactNode> = {
  // 4 bloques de color como la alfombra de la referencia
  alfombra: () => (
    <>
      <Caja p={[-0.62, 0.012, -0.52]} s={[1.24, 0.024, 1.04]} c={P.verde} />
      <Caja p={[0.62, 0.012, -0.52]} s={[1.24, 0.024, 1.04]} c={P.naranja} />
      <Caja p={[-0.62, 0.012, 0.52]} s={[1.24, 0.024, 1.04]} c={P.amarillo} />
      <Caja p={[0.62, 0.012, 0.52]} s={[1.24, 0.024, 1.04]} c={P.naranja} />
    </>
  ),
  mesa: () => (
    <>
      <Caja p={[0, 0.72, 0]} s={[1.2, 0.06, 0.7]} c={P.maderaOscura} />
      {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => (
        <Caja key={i} p={[x, 0.35, z]} s={[0.06, 0.7, 0.06]} c={P.maderaMuyOscura} />
      ))}
    </>
  ),
  sofa: () => (
    <>
      <Caja p={[0, 0.22, 0]} s={[1.9, 0.44, 0.9]} c={P.teal} r={0.06} />
      <Caja p={[0, 0.55, -0.37]} s={[1.9, 0.5, 0.16]} c={P.azul} r={0.06} />
      <Caja p={[-0.88, 0.4, 0.04]} s={[0.16, 0.5, 0.8]} c={P.azul} r={0.06} />
      <Caja p={[0.88, 0.4, 0.04]} s={[0.16, 0.5, 0.8]} c={P.azul} r={0.06} />
    </>
  ),
  ceniceroLleno: () => (
    <>
      <Cil p={[0, 0.02, 0]} r={0.09} h={0.04} c={P.negro} />
      {colillas.map(([x, z], i) => (
        <Cil key={i} p={[x, 0.07, z]} r={0.012} h={0.06} c={i % 2 ? P.blanco : P.cremaOsc} seg={6} />
      ))}
    </>
  ),
  ceniceroVacio: () => <Cil p={[0, 0.02, 0]} r={0.09} h={0.04} c={P.gris} />,
  atados: () => (
    <>
      <Caja p={[0, 0.06, 0]} s={[0.09, 0.12, 0.04]} c={P.gris} />
      <Caja p={[0.11, 0.06, 0.03]} s={[0.09, 0.12, 0.04]} c={P.rojoLibro} />
      <Caja p={[0.05, 0.18, 0.01]} s={[0.09, 0.12, 0.04]} c={P.gris} />
    </>
  ),
  libro: () => (
    <>
      <Caja p={[0, 0.02, 0]} s={[0.22, 0.04, 0.3]} c={P.azul} />
      <Caja p={[0.01, 0.025, 0]} s={[0.2, 0.034, 0.28]} c={P.blanco} r={0.004} />
      <Caja p={[0, 0.045, 0]} s={[0.22, 0.012, 0.3]} c={P.azul} />
    </>
  ),
  taza: () => (
    <>
      <Cil p={[0, 0.05, 0]} r={0.045} h={0.1} c={P.blanco} />
      <mesh position={[0.05, 0.05, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.025, 0.007, 6, 10]} />
        <meshStandardMaterial color={P.blanco} roughness={0.9} />
      </mesh>
    </>
  ),
  // maceta de terracota + hojas en dos pisos (abajo anchas y abiertas, arriba paradas)
  planta: () => (
    <>
      <Cil p={[0, 0.17, 0]} r={0.2} rb={0.14} h={0.34} c={P.tiesto} />
      <Cil p={[0, 0.35, 0]} r={0.215} h={0.04} c={P.tiesto} />
      <Cil p={[0, 0.5, 0]} r={0.012} h={0.3} c={P.verde} seg={5} />
      <Hojas n={6} y={0.37} largo={0.26} ancho={0.1} inclinacion={0.5} c={[P.hoja, P.hojaClara]} />
      <Hojas n={5} y={0.62} largo={0.22} ancho={0.09} inclinacion={0.95} giro={0.5} c={[P.hojaClara, P.hoja]} />
    </>
  ),
}
