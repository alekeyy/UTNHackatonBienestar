import { useEffect, useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { Caja } from './formas'
import { direccion, mover, zonaCercana } from './movimiento'
import type { Cercania, Obstaculo, ZonaEntrada } from './movimiento'
import { P } from './paleta'
import type { Interactivo, Lugar } from './salas'

export interface Destino { x: number; z: number; usar: boolean } // usar: al llegar, abre el objeto
const VELOCIDAD = 3.2 // m/s
const FUNDIDO = 0.4 // s
const SOMBRA = 0.25 // opacidad

// Persona minimalista: torso y cabeza cúbicos, dos piernas. No gira: es simétrica, como en la maqueta.
export function Persona({ inicio, obstaculos, objeto, bloqueado, saliendo, destinoRef, onCerca, onUsar, zonas, onZona }: {
  inicio: [number, number]; obstaculos: Obstaculo[]; objeto: Interactivo; bloqueado: boolean; saliendo: boolean
  destinoRef: RefObject<Destino | null>; onCerca: (c: boolean) => void; onUsar: () => void
  zonas: ZonaEntrada<Lugar>[]; onZona: (z: Cercania<Lugar> | null) => void // spec 27
}) {
  const [, teclas] = useKeyboardControls()
  const raiz = useRef<Group>(null)
  const cuerpo = useRef<Group>(null)
  const piernas = useRef<(Group | null)[]>([])
  const pos = useRef<[number, number]>([...inicio])
  const fase = useRef(0)
  const cerca = useRef(false)
  const zona = useRef<Cercania<Lugar> | null>(null)
  const sombra = useRef<Mesh>(null)
  const opacidad = useRef(0)
  const teclaVieja = useRef(true) // viene apretada del viaje: no mueve hasta soltarla, si no puede volver sin querer
  const alZona = useRef(onZona)
  useEffect(() => { alZona.current = onZona }, [onZona])
  // al irse de la habitación. En layout: si corre después, pisa lo que ya avisó la persona del lugar nuevo
  useLayoutEffect(() => () => {
    destinoRef.current = null
    cerca.current = false
    zona.current = null
    onCerca(false)
    alZona.current(null)
  }, [destinoRef, onCerca])

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const k = teclas()
    const arriba = Number(k.arriba) - Number(k.abajo)
    const derecha = Number(k.derecha) - Number(k.izquierda)
    if (!bloqueado && !arriba && !derecha) teclaVieja.current = false
    let dx = 0, dz = 0
    if (bloqueado) destinoRef.current = null
    else if ((arriba || derecha) && !teclaVieja.current) {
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
    if (z?.id !== zona.current?.id || z?.llego !== zona.current?.llego) { zona.current = z; alZona.current(z) }

    // llegó, o quedó trabado contra un objeto
    // shortcut: línea recta sin pathfinding, alcanza con una habitación de pocos muebles
    const d = destinoRef.current
    if (d && !camina) {
      destinoRef.current = null
      if (d.usar && c) onUsar()
    }

    const meta = saliendo ? 0 : 1
    if (opacidad.current !== meta) {
      const paso = dt / FUNDIDO
      const o = opacidad.current = Math.max(0, Math.min(1, opacidad.current + (saliendo ? -paso : paso)))
      raiz.current?.traverse((m) => {
        const mat = (m as Mesh).material as MeshBasicMaterial | undefined
        if (!mat) return
        mat.opacity = m === sombra.current ? o * SOMBRA : o
        const transparente = m === sombra.current || o < 1
        if (mat.transparent !== transparente) { mat.transparent = transparente; mat.needsUpdate = true }
      })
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
      <mesh ref={sombra} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.41, 32]} />
        <meshBasicMaterial color={P.sombra} transparent depthWrite={false} />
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
