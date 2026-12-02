import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, MathUtils, SRGBColorSpace } from 'three'
import type { Sprite, SpriteMaterial } from 'three'
import { P } from './paleta'

const N = 36

// pseudo-azar determinista (la capa se ve igual en cada carga)
const azar = (semilla: number) => () => ((semilla = (semilla * 16807) % 2147483647) - 1) / 2147483646

// bocanada blanda: varios círculos difusos superpuestos, sin red ni assets
function textura() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const r = azar(11)
  for (let i = 0; i < 7; i++) {
    const x = 64 + (r() - 0.5) * 44, y = 64 + (r() - 0.5) * 44, rad = 26 + r() * 26
    const grad = g.createRadialGradient(x, y, 0, x, y, rad)
    grad.addColorStop(0, 'rgba(255,255,255,0.55)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 128, 128)
  }
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

export function Humo({ dimensiones: { ancho, alto, profundidad }, nivel }: {
  dimensiones: { ancho: number; alto: number; profundidad: number }; nivel: number
}) {
  const tex = useMemo(() => textura(), [])
  const bolas = useMemo(() => {
    const r = azar(5)
    return Array.from({ length: N }, () => ({
      x: (r() - 0.5) * (ancho - 0.4), y: 0.5 + r() * (alto - 0.8), z: (r() - 0.5) * (profundidad - 0.4),
      s: 1.5 + r() * 1.7, rot: r() * 6.28, vel: (r() - 0.5) * 0.12, op: 0.55 + r() * 0.45, fase: r() * 6.28,
    }))
  }, [ancho, alto, profundidad])
  const refs = useRef<(Sprite | null)[]>([])
  const actual = useRef(nivel)

  useFrame((s, dt) => {
    actual.current = MathUtils.damp(actual.current, nivel, 1.6, Math.min(dt, 0.05)) // el humo entra y sale despacio
    const t = s.clock.elapsedTime
    refs.current.forEach((sp, i) => {
      if (!sp) return
      const b = bolas[i]
      const m = sp.material as SpriteMaterial
      sp.position.set(b.x + Math.cos(t * 0.13 + b.fase) * 0.25, b.y + Math.sin(t * 0.17 + b.fase) * 0.18, b.z)
      m.rotation = b.rot + t * b.vel
      m.opacity = actual.current * b.op * 0.42
      sp.visible = m.opacity > 0.004
    })
  })

  return (
    <>
      {bolas.map((b, i) => (
        <sprite key={i} ref={(el) => { refs.current[i] = el }} position={[b.x, b.y, b.z]} scale={[b.s, b.s, 1]}>
          <spriteMaterial map={tex} color={P.humo} transparent depthWrite={false} depthTest={false} opacity={0} />
        </sprite>
      ))}
    </>
  )
}
