import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import type { Group } from 'three'
import type { HabitoId } from '../datos/useHabitos'
import { Caja } from './formas'
import { direccion, mover, zonaCercana } from './movimiento'
import type { Cercania, Obstaculo, ZonaEntrada } from './movimiento'
import { P } from './paleta'
import type { Interactivo } from './salas'

export interface Destino { x: number; z: number; usar: boolean } // usar: al llegar, abre el objeto
const VELOCIDAD = 3.2 // m/s

// Persona minimalista: torso y cabeza cúbicos, dos piernas. No gira: es simétrica, como en la maqueta.
export function Persona({ inicio, obstaculos, objeto, bloqueado, destinoRef, onCerca, onUsar, zonas = [], onZona }: {
  inicio: [number, number]; obstaculos: Obstaculo[]; objeto: Interactivo; bloqueado: boolean
  destinoRef: RefObject<Destino | null>; onCerca: (c: boolean) => void; onUsar: () => void
  zonas?: ZonaEntrada<HabitoId>[]; onZona?: (z: Cercania<HabitoId> | null) => void // spec 27
}) {
  const [, teclas] = useKeyboardControls()
  const raiz = useRef<Group>(null)
  const cuerpo = useRef<Group>(null)
  const piernas = useRef<(Group | null)[]>([])
  const pos = useRef<[number, number]>([...inicio])
  const fase = useRef(0)
  const cerca = useRef(false)
  const zona = useRef<Cercania<HabitoId> | null>(null)
  const alZona = useRef(onZona)
  useEffect(() => { alZona.current = onZona }, [onZona])
  useEffect(() => () => { destinoRef.current = null; onCerca(false); alZona.current?.(null) }, [destinoRef, onCerca]) // al irse de la habitación

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const k = teclas()
    const arriba = Number(k.arriba) - Number(k.abajo)
    const derecha = Number(k.derecha) - Number(k.izquierda)
    let dx = 0, dz = 0
    if (bloqueado) destinoRef.current = null
    else if (arriba || derecha) {
      destinoRef.current = null
      ;[dx, dz] = direccion(arriba, derecha)
    } else if (destinoRef.current) {
      const x = destinoRef.current.x - pos.current[0], z = destinoRef.current.z - pos.current[1]
      const d = Math.hypot(x, z) || 1
      const paso = Math.min(1, d / (VELOCIDAD * dt)) // no pasarse del destino
      ;[dx, dz] = [(x / d) * paso, (z / d) * paso]
    }

    const [ax, az] = pos.current
    pos.current = mover(ax, az, dx * VELOCIDAD * dt, dz * VELOCIDAD * dt, obstaculos)
    const avance = Math.hypot(pos.current[0] - ax, pos.current[1] - az)
    const camina = avance > 0.001

    const c = Math.hypot(pos.current[0] - objeto.pos[0], pos.current[1] - objeto.pos[1]) < objeto.alcance
    if (c !== cerca.current) { cerca.current = c; onCerca(c) }

    const z = zonaCercana(pos.current[0], pos.current[1], zonas)
    if (z?.id !== zona.current?.id || z?.llego !== zona.current?.llego) { zona.current = z; alZona.current?.(z) }

    // llegó, o quedó trabado contra un objeto
    // shortcut: línea recta sin pathfinding, alcanza con una habitación de pocos muebles
    const d = destinoRef.current
    if (d && !camina) {
      destinoRef.current = null
      if (d.usar && c) onUsar()
    }

    fase.current = camina ? fase.current + dt * 11 : 0
    const s = Math.sin(fase.current)
    raiz.current?.position.set(pos.current[0], 0, pos.current[1])
    cuerpo.current?.position.setY(Math.abs(s) * 0.05)
    piernas.current.forEach((g, i) => {
      const lado = i ? 1 : -1
      const n = Math.hypot(dx, dz) || 1
      g?.position.set(lado * 0.11 + (dx / n) * s * lado * 0.14, Math.max(0, s * lado) * 0.07, -lado * 0.11 + (dz / n) * s * lado * 0.14)
    })
  })

  return (
    <group ref={raiz} position={[inicio[0], 0, inicio[1]]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.41, 32]} />
        <meshBasicMaterial color={P.sombra} transparent opacity={0.25} depthWrite={false} />
      </mesh>
      {[0, 1].map((i) => (
        <group key={i} ref={(g) => { piernas.current[i] = g }}><Caja s={[0.16, 0.78, 0.16]} c={P.piernas} /></group>
      ))}
      <group ref={cuerpo}>
        <Caja p={[0, 0.72, 0]} s={[0.42, 0.85, 0.42]} c={P.torso} />
        <Caja p={[0, 1.57, 0]} s={[0.27, 0.5, 0.27]} c={P.piel} />
      </group>
    </group>
  )
}
