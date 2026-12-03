import { useEffect, useRef } from 'react'
import { ALTO, ANCHO } from './escenas'
import type { Dibujo } from './escenas'

// Canvas que anima una escena; al cambiar `dibujar` vuelve a empezar. Con movimiento reducido muestra el final.
export function Escena({ dibujar }: { dibujar: Dibujo }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const g = ref.current?.getContext('2d')
    if (!g) return
    const quieta = matchMedia('(prefers-reduced-motion: reduce)').matches
    const inicio = performance.now()
    let cuadro = 0
    const pintar = (ahora: number) => {
      g.clearRect(0, 0, ANCHO, ALTO)
      dibujar(g, quieta ? 30 : Math.max(0, ahora - inicio) / 1000, quieta ? 0 : ahora / 1000)
      if (!quieta) cuadro = requestAnimationFrame(pintar)
    }
    cuadro = requestAnimationFrame(pintar)
    return () => cancelAnimationFrame(cuadro)
  }, [dibujar])
  return <canvas ref={ref} className="escena" width={ANCHO} height={ALTO} aria-hidden="true" />
}
