import type { ReactNode } from 'react'

const M = ({ c }: { c: string }) => <meshStandardMaterial color={c} flatShading />

const Caja = ({ p, s, c }: { p: [number, number, number]; s: [number, number, number]; c: string }) => (
  <mesh position={p} castShadow>
    <boxGeometry args={s} />
    <M c={c} />
  </mesh>
)

const Cil = ({ p, r, h, c, seg = 8 }: { p: [number, number, number]; r: number; h: number; c: string; seg?: number }) => (
  <mesh position={p} castShadow>
    <cylinderGeometry args={[r, r, h, seg]} />
    <M c={c} />
  </mesh>
)

const colillas: [number, number][] = [[0.02, 0.01], [-0.03, 0.03], [0.04, -0.03], [-0.02, -0.04], [0.0, 0.05]]

// Placeholders hasta tener GLB. Origen en la base, 1 unidad = 1 m.
export const primitivas: Record<string, () => ReactNode> = {
  alfombra: () => <Caja p={[0, 0.01, 0]} s={[2.6, 0.02, 2.2]} c="#7a5c4a" />,
  mesa: () => (
    <>
      <Caja p={[0, 0.72, 0]} s={[1.2, 0.06, 0.7]} c="#8b6b4a" />
      {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => (
        <Caja key={i} p={[x, 0.35, z]} s={[0.06, 0.7, 0.06]} c="#6b4f35" />
      ))}
    </>
  ),
  sofa: () => (
    <>
      <Caja p={[0, 0.25, 0]} s={[1.9, 0.5, 0.9]} c="#4f6b6b" />
      <Caja p={[0, 0.7, -0.38]} s={[1.9, 0.5, 0.15]} c="#456060" />
    </>
  ),
  ceniceroLleno: () => (
    <>
      <Cil p={[0, 0.02, 0]} r={0.09} h={0.04} c="#2f2f2f" />
      {colillas.map(([x, z], i) => (
        <Cil key={i} p={[x, 0.07, z]} r={0.012} h={0.06} c={i % 2 ? '#d9d2c3' : '#8a7d6a'} seg={5} />
      ))}
    </>
  ),
  ceniceroVacio: () => <Cil p={[0, 0.02, 0]} r={0.09} h={0.04} c="#8a8a8a" />,
  atados: () => (
    <>
      <Caja p={[0, 0.06, 0]} s={[0.09, 0.12, 0.04]} c="#c9d2d9" />
      <Caja p={[0.11, 0.06, 0.03]} s={[0.09, 0.12, 0.04]} c="#b84a3a" />
      <Caja p={[0.05, 0.18, 0.01]} s={[0.09, 0.12, 0.04]} c="#c9d2d9" />
    </>
  ),
  libro: () => (
    <>
      <Caja p={[0, 0.02, 0]} s={[0.22, 0.04, 0.3]} c="#3d5a80" />
      <Caja p={[0.01, 0.045, 0]} s={[0.2, 0.012, 0.28]} c="#f1ead8" />
    </>
  ),
  taza: () => (
    <>
      <Cil p={[0, 0.05, 0]} r={0.045} h={0.1} c="#e8e1d2" />
      <Caja p={[0.06, 0.05, 0]} s={[0.03, 0.05, 0.015]} c="#e8e1d2" />
    </>
  ),
  planta: () => (
    <>
      <Cil p={[0, 0.2, 0]} r={0.2} h={0.4} c="#a4573a" />
      <mesh position={[0, 0.7, 0]} castShadow>
        <icosahedronGeometry args={[0.32, 0]} />
        <M c="#4f9a4a" />
      </mesh>
      <mesh position={[0.12, 1.0, 0.05]} castShadow>
        <icosahedronGeometry args={[0.2, 0]} />
        <M c="#6bb35e" />
      </mesh>
    </>
  ),
}
