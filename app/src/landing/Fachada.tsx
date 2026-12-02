import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'

const M = ({ c, e }: { c: string; e?: string }) => (
  <meshStandardMaterial color={c} flatShading emissive={e ?? '#000'} emissiveIntensity={e ? 0.8 : 0} />
)

const Caja = ({ p, s, c, e }: { p: [number, number, number]; s: [number, number, number]; c: string; e?: string }) => (
  <mesh position={p}>
    <boxGeometry args={s} />
    <M c={c} e={e} />
  </mesh>
)

const Arbol = ({ x, z, h = 1 }: { x: number; z: number; h?: number }) => (
  <group position={[x, 0, z]} scale={h}>
    <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.1, 0.14, 0.8, 5]} /><M c="#6b4a2f" /></mesh>
    <mesh position={[0, 1.4, 0]}><coneGeometry args={[0.7, 1.6, 6]} /><M c="#3f8a4a" /></mesh>
    <mesh position={[0, 2.1, 0]}><coneGeometry args={[0.5, 1.2, 6]} /><M c="#4a9d54" /></mesh>
  </group>
)

const LADO = 5 // la casa es cuadrada, el techo es una pirámide
const ALTO = 2.6

export function Fachada({ onPuerta }: { onPuerta: () => void }) {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[16, 24]} />
        <M c="#79b46a" />
      </mesh>
      {/* camino */}
      <Caja p={[0, 0.02, 5]} s={[1.1, 0.04, 6]} c="#d8c9a3" />

      {/* cuerpo */}
      <Caja p={[0, ALTO / 2, 0]} s={[LADO, ALTO, LADO]} c="#f0dfc0" />
      {/* techo */}
      <mesh position={[0, ALTO + 0.9, 0]} rotation-y={Math.PI / 4}>
        <coneGeometry args={[(LADO / Math.SQRT2) * 1.12, 1.8, 4]} />
        <M c="#b5523b" />
      </mesh>
      <Caja p={[1.4, ALTO + 1.2, -0.8]} s={[0.5, 1.2, 0.5]} c="#8a4a3a" />

      {/* ventanas con luz cálida */}
      {[-1.6, 1.6].map((x) => (
        <group key={x}>
          <Caja p={[x, 1.5, LADO / 2 + 0.02]} s={[0.9, 0.9, 0.06]} c="#e9e4da" />
          <Caja p={[x, 1.5, LADO / 2 + 0.06]} s={[0.75, 0.75, 0.04]} c="#ffd98a" e="#ffb84a" />
        </group>
      ))}

      {/* puerta: clickeable */}
      <group position={[0, 0, LADO / 2]}
        onClick={onPuerta}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = '')}>
        <Caja p={[0, 1.0, 0.03]} s={[1.15, 2.05, 0.06]} c="#e9e4da" />
        <Caja p={[0, 0.95, 0.07]} s={[0.95, 1.9, 0.06]} c="#7a4a2a" />
        <mesh position={[0.32, 0.95, 0.12]}><sphereGeometry args={[0.05, 6, 6]} /><M c="#f2b84b" /></mesh>
      </group>

      <Arbol x={-4.5} z={3} h={1.2} />
      <Arbol x={5} z={2} />
      <Arbol x={-6} z={-3} h={1.4} />
      <Arbol x={6.5} z={-4} h={1.1} />
      <Arbol x={3.5} z={-7} h={1.3} />
    </group>
  )
}

const mirada = new Vector3(0, 3.4, 0)

// Cámara de la landing: se balancea suave; al entrar viaja a la puerta.
export function CamaraLanding({ entrando }: { entrando: boolean }) {
  const look = useRef(mirada.clone())
  useFrame(({ camera, clock }, dt) => {
    dt = Math.min(dt, 0.05)
    const t = clock.elapsedTime
    const lam = entrando ? 2.8 : 2
    const tx = entrando ? 0 : Math.sin(t * 0.25) * 2.5
    const ty = entrando ? 1.3 : 3
    const tz = entrando ? 3.9 : 13
    camera.position.x = MathUtils.damp(camera.position.x, tx, lam, dt)
    camera.position.y = MathUtils.damp(camera.position.y, ty, lam, dt)
    camera.position.z = MathUtils.damp(camera.position.z, tz, lam, dt)
    look.current.y = MathUtils.damp(look.current.y, entrando ? 1.0 : 3.4, lam, dt)
    look.current.z = MathUtils.damp(look.current.z, entrando ? 2.6 : 0, lam, dt)
    camera.lookAt(look.current)
  })
  return null
}
