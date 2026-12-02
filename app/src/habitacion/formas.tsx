import { RoundedBox } from '@react-three/drei'

export type V3 = [number, number, number]

// Material común: sombreado suave, mate. Estilo "pastel low-poly": pocos polígonos, aristas redondeadas, sin facetas duras.
const M = ({ c }: { c: string }) => <meshStandardMaterial color={c} roughness={0.9} metalness={0} />

// Caja con aristas redondeadas. El radio se limita al lado más fino para que tablas delgadas no se deformen.
export const Caja = ({ p, s, c, rot, r }: { p: V3; s: V3; c: string; rot?: V3; r?: number }) => (
  <RoundedBox args={s} radius={r ?? Math.min(0.02, Math.min(...s) * 0.4)} smoothness={3} position={p} rotation={rot} castShadow receiveShadow>
    <M c={c} />
  </RoundedBox>
)

// Cilindro (o cono truncado con `rb`). seg bajo = low-poly; con pocos lados sirve para triángulos/rombos de cuadros.
export const Cil = ({ p, r, h, c, seg = 14, rb, rot }: { p: V3; r: number; h: number; c: string; seg?: number; rb?: number; rot?: V3 }) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r, rb ?? r, h, seg]} />
    <M c={c} />
  </mesh>
)

// Elipsoide de semiejes `s`: hojas, almohadones, copas.
export const Elip = ({ p, s, c, rot }: { p: V3; s: V3; c: string; rot?: V3 }) => (
  <mesh position={p} rotation={rot} scale={s} castShadow receiveShadow>
    <sphereGeometry args={[1, 10, 7]} />
    <M c={c} />
  </mesh>
)
