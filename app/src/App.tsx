import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { NeutralToneMapping } from 'three'
import { Landing } from './landing/Landing'
import { Habitacion } from './habitacion/Habitacion'
import { PrimeraPersona, TeclasMovimiento, ID_LIENZO_PRIMERA } from './habitacion/PrimeraPersona'
import { SelectorEstado, useAjustes } from './debug/SelectorEstado'
import { fumar } from './habitaciones/fumar'
import { useDemo } from './demo/estado'
import { ESCENA_REFERENCIA } from './demo/objetos/registro'
import { Muebles } from './demo/Muebles'
import type { Vista } from './demo/Vista'
import { Carrusel } from './demo/Carrusel'
import { Bloqueo } from './demo/Bloqueo'
import { SALAS } from './demo/salas'
import { useSalas } from './demo/useSalas'
import { Piso } from './demo/Piso'
import { PanelObjetos } from './demo/PanelObjetos'
import { ModalDatos } from './demo/datos/ModalDatos'
import type { Estado } from './habitacion/tipos'

const fumarSinBase = { ...fumar, props: [] }

function Sala({ estado, onEstado, onSalir }: { estado: Estado; onEstado: (e: Estado) => void; onSalir: () => void }) {
  const { velocidad, caminata, brillo } = useAjustes()
  const { ancho, profundidad } = fumar.dimensiones
  const [demo, dispatch] = useDemo()
  const [vista, setVista] = useState<Vista>(hash.includes('primera') ? 'primera' : 'iso')
  const salas = useSalas()
  useEffect(() => { if (hash.includes('escena')) dispatch({ t: 'escena', ids: ESCENA_REFERENCIA }) }, [dispatch])

  // primera persona solo existe para la sala de fumar; el carrusel es solo isométrico
  const activa = vista === 'iso' ? SALAS[salas.indice] : SALAS[0]
  const datosActiva = salas.datos[activa.id]
  const cambiarVista = (v: Vista) => { document.exitPointerLock?.(); setVista(v) }
  const cargar = () => salas.setModal(true)

  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      {vista === 'iso' ? (
        <Carrusel indice={salas.indice} onIndice={salas.setIndice} estado={estado} demo={demo} velocidad={velocidad} brillo={brillo}
          bloqueadas={salas.bloqueadas} onCargar={cargar} />
      ) : (
        <div id={ID_LIENZO_PRIMERA} style={{ position: 'absolute', inset: 0 }}>
          <TeclasMovimiento>
            <Canvas gl={{ toneMapping: NeutralToneMapping }} shadows="percentage" camera={{ position: [0, 1.6, 1.8], rotation: [0, giro, 0], fov: 70 }}>
              <Habitacion config={demo.ocultarBase ? fumarSinBase : fumar} estado={estado} velocidad={velocidad} brillo={brillo} ventana={!demo.ocultarBase} />
              <Piso id={demo.piso} />
              <Muebles items={demo.items} />
              <PrimeraPersona ancho={ancho} profundidad={profundidad} velocidad={caminata} />
            </Canvas>
          </TeclasMovimiento>
          <Bloqueo visible={salas.bloqueadas.fumar} sala={SALAS[0]} onCargar={cargar} />
        </div>
      )}
      <SelectorEstado estado={estado} onEstado={onEstado} onSalir={onSalir} />
      <PanelObjetos estado={demo} dispatch={dispatch} vista={vista} onVista={cambiarVista} activa={activa} onReiniciar={() => salas.reiniciar(activa.id)} />
      <div className="hud" style={{ bottom: 12, right: 12 }}>
        <button onClick={cargar}>Cargar datos</button>
      </div>
      {salas.modal && (
        <ModalDatos key={activa.id} sala={activa} registros={datosActiva.registros ?? []} onGuardar={datosActiva.guardar} onCerrar={() => salas.setModal(false)} />
      )}
    </div>
  )
}

// atajo de debug: abrir con #sala1, #sala2 o #sala3 salta directo a la habitación
const hash = location.hash
const atajo = /^#sala([123])?/.exec(hash)
const giro = (Number(/giro=(-?\d+)/.exec(hash)?.[1]) || 0) * Math.PI / 180 // debug: rumbo inicial de la cámara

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
