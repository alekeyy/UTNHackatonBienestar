import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { Vector3 } from 'three'
import type { OrthographicCamera as CamaraOrto } from 'three'
import { amortiguar } from './animacion'
import { ESCALA_LEJOS, salaDe } from './salas'
import type { Lugar } from './salas'

// Isométrica fija. La elevación (~34°) sale de medir la maqueta: alto/ancho del rombo del piso = 0.56.
const DIR = new Vector3(1, 0.9546, 1).normalize().multiplyScalar(60)
const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Centro y zoom de cada lugar, medidos sobre las maquetas (1252×768 la gestión, 1280×800 la habitación).
function encuadre(foco: Lugar, w: number, h: number): { centro: Vector3; zoom: number } {
  if (foco === 'gestion') return { centro: new Vector3(-0.61, 0, -2.33), zoom: Math.min(w / 1252, h / 768) * 63.6 }
  const s = salaDe(foco)
  return {
    centro: new Vector3(-0.89, 0, -2.78).multiplyScalar(ESCALA_LEJOS).add(new Vector3(...s.pos)),
    zoom: Math.min(w / 1280, h / 800) * 210,
  }
}

export function Camara({ foco }: { foco: Lugar }) {
  const { width, height } = useThree((s) => s.size)
  const ref = useRef<CamaraOrto>(null)
  const [inicial] = useState(() => encuadre(foco, width, height))
  const centro = useRef(inicial.centro.clone())
  const zoom = useRef(inicial.zoom)

  useFrame((_, dt) => {
    const c = ref.current
    if (!c) return
    const meta = encuadre(foco, width, height)
    const vel = quieto ? 200 : 4.5
    const k = 1 - Math.exp(-vel * Math.min(dt, 0.05))
    centro.current.lerp(meta.centro, k)
    zoom.current = amortiguar(zoom.current, meta.zoom, dt, vel)
    c.position.copy(centro.current).add(DIR)
    c.lookAt(centro.current)
    c.zoom = zoom.current
    c.updateProjectionMatrix()
  })
  return <OrthographicCamera ref={ref} makeDefault near={0.1} far={140} position={DIR.clone().add(inicial.centro)} zoom={inicial.zoom} />
}
