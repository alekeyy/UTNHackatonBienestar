import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Landing } from './landing/Landing'
import { Habitacion } from './habitacion/Habitacion'
import { PrimeraPersona, TeclasMovimiento } from './habitacion/PrimeraPersona'
import { SelectorEstado, useAjustes } from './debug/SelectorEstado'
import { fumar } from './habitaciones/fumar'
import type { Estado } from './habitacion/tipos'

function Sala({ estado, onEstado, onSalir }: { estado: Estado; onEstado: (e: Estado) => void; onSalir: () => void }) {
  const { velocidad, caminata, brillo } = useAjustes()
  const { ancho, profundidad } = fumar.dimensiones
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <TeclasMovimiento>
        <Canvas camera={{ position: [0, 1.6, 1.8], rotation: [0, 0, 0], fov: 70 }}>
          <Habitacion config={fumar} estado={estado} velocidad={velocidad} brillo={brillo} />
          <PrimeraPersona ancho={ancho} profundidad={profundidad} velocidad={caminata} />
        </Canvas>
      </TeclasMovimiento>
      <SelectorEstado estado={estado} onEstado={onEstado} onSalir={onSalir} />
    </div>
  )
}

// atajo de debug: abrir con #sala1, #sala2 o #sala3 salta directo a la habitación
const atajo = /^#sala([123])?$/.exec(location.hash)

export default function App() {
  const [vista, setVista] = useState<'landing' | 'habitacion'>(atajo ? 'habitacion' : 'landing')
  const [entrando, setEntrando] = useState(false)
  const [negro, setNegro] = useState(false)
  const [estado, setEstado] = useState<Estado>((Number(atajo?.[1]) || 1) as Estado)
  const timers = useRef<number[]>([])
  const en = (ms: number, f: () => void) => void timers.current.push(window.setTimeout(f, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // cámara a la puerta (~1 s) → fundido a negro → habitación → fundido de entrada
  const entrar = useCallback(() => {
    if (entrando) return
    setEntrando(true)
    en(1000, () => setNegro(true))
    en(1600, () => { setVista('habitacion'); setEntrando(false) })
    en(1800, () => setNegro(false))
  }, [entrando])

  const salir = useCallback(() => {
    document.exitPointerLock?.()
    setNegro(true)
    en(600, () => { setVista('landing'); window.scrollTo(0, 0) })
    en(800, () => setNegro(false))
  }, [])

  return (
    <>
      {vista === 'landing'
        ? <Landing entrando={entrando} onEntrar={entrar} />
        : <Sala estado={estado} onEstado={setEstado} onSalir={salir} />}
      <div className="negro" style={{ opacity: negro ? 1 : 0 }} />
    </>
  )
}
