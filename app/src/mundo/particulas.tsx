import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { amortiguar } from './animacion'

// Motor de partículas que usan los efectos de las habitaciones.

export const azar = (i: number) => { const v = Math.sin(i * 91.7) * 4375.5; return v - Math.floor(v) }

type Mover = (g: Group, i: number, t: number) => number // ubica la partícula y devuelve su tamaño (0..1)

// N partículas que aparecen y desaparecen suave según cuántas pida el mood.
export function Particulas({ n, cuantas, mover, children }: {
  n: number; cuantas: number; mover: Mover; children: (i: number) => ReactNode
}) {
  const refs = useRef<(Group | null)[]>([])
  const escalas = useRef<number[]>(Array(n).fill(0))
  useFrame((s, dt) => {
    refs.current.forEach((g, i) => {
      if (!g) return
      const e = (escalas.current[i] = amortiguar(escalas.current[i], i < cuantas ? 1 : 0, dt))
      const tam = e * mover(g, i, s.clock.elapsedTime)
      g.visible = tam > 0.01
      g.scale.setScalar(Math.max(tam, 0.001))
    })
  })
  return <>{Array.from({ length: n }, (_, i) => <group key={i} ref={(g) => { refs.current[i] = g }} visible={false}>{children(i)}</group>)}</>
}
