import { useEffect, useMemo } from 'react'
import { PISOS } from './pisos'

export function Piso({ id }: { id: string }) {
  const def = PISOS.find((p) => p.id === id)
  const tex = useMemo(() => def?.textura?.() ?? null, [def])
  useEffect(() => () => tex?.dispose(), [tex])
  if (!def || !tex) return null
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} receiveShadow>
      <planeGeometry args={[def.tamano, def.tamano]} />
      <meshStandardMaterial map={tex} />
    </mesh>
  )
}
