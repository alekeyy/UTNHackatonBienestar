import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { CanvasTexture, SRGBColorSpace } from 'three'
import type { OrthographicCamera as Camara } from 'three'

export type Vista = 'iso' | 'primera'

// Isométrica: cámara fuera de la caja, sobre la esquina (+x,+z). Las paredes cercanas y el techo desaparecen solos:
// los materiales de Habitacion son BackSide, así que desde afuera sus caras quedan de espaldas y se descartan.
const DIST = 10
const OBJETIVO: [number, number, number] = [0, 0.9, 0]

export function CamaraIso() {
  const { width, height } = useThree((s) => s.size)
  const zoom = Math.min(width / 9, height / 7.6) // píxeles por metro: la sala (~7 × 6.4 m proyectados) entra en cualquier ventana
  return (
    <OrthographicCamera makeDefault position={[DIST, DIST + OBJETIVO[1], DIST]} zoom={zoom} near={0.1} far={100}
      onUpdate={(c: Camara) => c.lookAt(...OBJETIVO)} />
  )
}

// Degradé de la imagen de referencia (arriba menta clara → abajo verde azulado)
export function Fondo({ arriba = '#adecd9', abajo = '#5aa7b0' }: { arriba?: string; abajo?: string }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 4
    c.height = 256
    const g = c.getContext('2d')!
    const grad = g.createLinearGradient(0, 0, 0, 256)
    grad.addColorStop(0, arriba)
    grad.addColorStop(1, abajo)
    g.fillStyle = grad
    g.fillRect(0, 0, 4, 256)
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    return t
  }, [arriba, abajo])
  return <primitive object={tex} attach="background" />
}
