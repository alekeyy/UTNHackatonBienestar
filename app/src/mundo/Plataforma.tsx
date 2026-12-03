import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { MeshBasicMaterial } from 'three'
import type { Group, Mesh } from 'three'
import { amortiguar, useColor } from './animacion'
import { LADO } from './movimiento'
import { P } from './paleta'

// Grupo que crece o se achica hasta `escala` (0 = no se ve). soloY: crece hacia arriba, para las paredes.
export function Aparece({ escala, soloY, pos, rotY = 0, children }: {
  escala: number; soloY?: boolean; pos?: [number, number, number]; rotY?: number; children: ReactNode
}) {
  const g = useRef<Group>(null)
  const actual = useRef(escala)
  useFrame((_, dt) => {
    if (!g.current) return
    const s = (actual.current = amortiguar(actual.current, escala, dt))
    g.current.visible = s > 0.01
    g.current.scale.set(soloY ? 1 : s, Math.max(s, 0.001), soloY ? 1 : s)
  })
  return <group ref={g} position={pos} rotation={[0, rotY, 0]}>{children}</group>
}

const oculto = new MeshBasicMaterial({ color: P.fondo })

// Losa isométrica: tres caras visibles (+x derecha, +y arriba, +z izquierda). `grosor` en metros locales.
export function Plataforma({ piso, lejos = false, onPiso, onElegir }: {
  piso: string; lejos?: boolean; onPiso?: (x: number, z: number) => void; onElegir?: () => void
}) {
  const arriba = useColor(piso)
  const izq = useColor(lejos ? P.losaLejosIzq : P.losaIzq)
  const der = useColor(lejos ? P.losaLejosDer : P.losaDer)
  const losa = useRef<Mesh>(null)
  const grosor = useRef(lejos ? 0.89 : 0.53)
  useFrame((_, dt) => {
    grosor.current = amortiguar(grosor.current, lejos ? 0.89 : 0.45, dt)
    losa.current?.scale.setY(grosor.current)
    losa.current?.position.setY(-grosor.current / 2)
  })
  const clic = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6 || !onPiso) return
    e.stopPropagation()
    const l = e.object.parent!.worldToLocal(e.point.clone())
    onPiso(l.x, l.z)
  }
  const elegir = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return
    e.stopPropagation()
    onElegir?.()
  }
  const cursor = (c: string) => onElegir ? () => { document.body.style.cursor = c } : undefined
  return (
    <mesh ref={losa} material={[der, oculto, arriba, oculto, izq, oculto]} onClick={onPiso ? clic : onElegir ? elegir : undefined}
      onPointerOver={cursor('pointer')} onPointerOut={cursor('')}>
      <boxGeometry args={[LADO, 1, LADO]} />
    </mesh>
  )
}
