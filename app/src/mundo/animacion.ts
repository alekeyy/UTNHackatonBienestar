import { useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, MathUtils, MeshBasicMaterial } from 'three'

const VEL = 4
export const amortiguar = (a: number, b: number, dt: number, vel = VEL) => MathUtils.damp(a, b, vel, Math.min(dt, 0.05))

// Color sin luz (exacto a la paleta) que viaja hacia el valor pedido.
export function useColor(hex: string) {
  const [mat] = useState(() => new MeshBasicMaterial({ color: hex }))
  const meta = useMemo(() => new Color(hex), [hex])
  useFrame((_, dt) => { mat.color.lerp(meta, 1 - Math.exp(-VEL * Math.min(dt, 0.05))) })
  return mat
}
