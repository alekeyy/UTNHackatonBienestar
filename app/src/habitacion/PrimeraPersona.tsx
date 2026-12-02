import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { KeyboardControls, PointerLockControls, useKeyboardControls } from '@react-three/drei'
import { Vector3 } from 'three'

const MAPA = [
  { name: 'adelante', keys: ['KeyW', 'ArrowUp'] },
  { name: 'atras', keys: ['KeyS', 'ArrowDown'] },
  { name: 'izq', keys: ['KeyA', 'ArrowLeft'] },
  { name: 'der', keys: ['KeyD', 'ArrowRight'] },
]

export const TeclasMovimiento = ({ children }: { children: ReactNode }) => (
  <KeyboardControls map={MAPA}>{children}</KeyboardControls>
)

const MARGEN = 0.3
const ALTURA_OJOS = 1.6

// Contenedor del <Canvas> de primera persona: PointerLockControls solo bloquea al hacer click ahí (por defecto escucha todo el documento y un click en cualquier botón del HUD bloqueaba el mouse).
export const ID_LIENZO_PRIMERA = 'lienzo-primera'

export function PrimeraPersona({ ancho, profundidad, velocidad }: { ancho: number; profundidad: number; velocidad: number }) {
  const [, get] = useKeyboardControls()
  const camera = useThree((s) => s.camera)
  const v = useMemo(() => ({ f: new Vector3(), r: new Vector3() }), [])

  useFrame((_, dt) => {
    const k = get()
    const avance = Number(k.adelante) - Number(k.atras)
    const lado = Number(k.der) - Number(k.izq)
    if (avance || lado) {
      camera.getWorldDirection(v.f)
      v.f.y = 0
      v.f.normalize()
      v.r.set(-v.f.z, 0, v.f.x)
      const d = velocidad * Math.min(dt, 0.05)
      camera.position.addScaledVector(v.f, avance * d).addScaledVector(v.r, lado * d)
    }
    // "colisión": recortar a la caja
    const lx = ancho / 2 - MARGEN
    const lz = profundidad / 2 - MARGEN
    camera.position.x = Math.max(-lx, Math.min(lx, camera.position.x))
    camera.position.z = Math.max(-lz, Math.min(lz, camera.position.z))
    camera.position.y = ALTURA_OJOS
  })

  return <PointerLockControls selector={`#${ID_LIENZO_PRIMERA} canvas`} />
}
