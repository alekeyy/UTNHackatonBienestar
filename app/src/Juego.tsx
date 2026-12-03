import { useCallback, useEffect, useRef, useState } from 'react'
import { useHabitos } from './datos/useHabitos'
import type { HabitoId } from './datos/useHabitos'
import { SelectorEstado } from './debug/SelectorEstado'
import { Mundo } from './mundo/Mundo'
import type { VistaSala } from './mundo/Mundo'
import { SALAS } from './mundo/salas'
import type { Estado, Lugar } from './mundo/salas'
import { AvisoGuardado } from './ui/AvisoGuardado'
import { Ayuda } from './intro/Ayuda'
import { Cita } from './ui/Cita'
import { Computadora } from './ui/Computadora'
import { Volver } from './ui/Volver'
import { musica } from './musica/motor'
import { estadoMusical } from './musica/patrones.js'

const VIAJE = 1100 // ms de cámara
const TRANSICION = 2000 // ms mirando cómo cambia la habitación
const debug = new URLSearchParams(location.search).get('debug') === '1'

const SALUDO = 3200 // ms que se ve el saludo de vuelta (igual que su animación en index.css)

export function Juego({ ayudaInicial, saludo: saludoInicial }: { ayudaInicial: boolean; saludo: boolean }) {
  const [saludo, setSaludo] = useState(saludoInicial)
  useEffect(() => {
    if (!saludo) return
    const t = window.setTimeout(() => setSaludo(false), SALUDO)
    return () => clearTimeout(t)
  }, [saludo])
  const habitos = useHabitos()
  const [lugar, setLugar] = useState<Lugar>('gestion') // dónde está la persona
  const [foco, setFoco] = useState<Lugar>('gestion') // a dónde mira la cámara
  const [ultima, setUltima] = useState<HabitoId | null>(null) // última habitación visitada: se vuelve frente a su entrada
  const [viajando, setViajando] = useState(false)
  const [saliendo, setSaliendo] = useState(false) // la persona se desvanece antes de cambiar de lugar
  const [panel, setPanel] = useState(false)
  const [ayuda, setAyuda] = useState(ayudaInicial) // solo en la primera entrada; después, con el botón Ayuda
  const [cerca, setCerca] = useState(false)
  const [cita, setCita] = useState<number | null>(null) // null = sin cita; cada número, un pedido de cita nueva
  const [retenida, setRetenida] = useState<{ id: HabitoId; antes: VistaSala } | null>(null) // se muestra como estaba hasta que llega la cámara
  const [forzado, setForzado] = useState<Partial<Record<HabitoId, Estado>>>({}) // solo debug

  const timers = useRef<number[]>([])
  const en = (ms: number, f: () => void) => void timers.current.push(window.setTimeout(f, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const bloqueado = viajando || panel || ayuda
  const salas = Object.fromEntries(SALAS.map(({ id }) => [id, retenida?.id === id
    ? retenida.antes
    : { estado: forzado[id] ?? (habitos[id].estado as Estado), abierta: habitos[id].desbloqueada }])) as Record<HabitoId, VistaSala>

  // La música sigue a la habitación que se ve: con la retenida, cambia recién cuando cambia la habitación.
  const estadoDeLaMusica = estadoMusical(foco, foco === 'gestion' ? undefined : salas[foco]) as Estado
  useEffect(() => musica.cambiarEstado(estadoDeLaMusica), [estadoDeLaMusica])

  // al acercarse al personaje ya habla, sin apretar nada; al alejarse se calla
  const onCerca = useCallback((c: boolean) => { setCerca(c); setCita(c ? 0 : null) }, [])

  const ir = useCallback((l: Lugar) => {
    document.body.style.cursor = ''
    setPanel(false)
    setCita(null)
    setViajando(true)
    setSaliendo(true)
    setFoco(l)
    en(VIAJE / 2, () => { setLugar(l); setSaliendo(false); if (l !== 'gestion') setUltima(l) })
    en(VIAJE, () => setViajando(false))
  }, [])

  // cambió una habitación: la cámara viaja, se ve la transición y vuelve
  const mostrarCambio = useCallback((id: HabitoId, antes: { estado: number; desbloqueada: boolean }) => {
    setRetenida({ id, antes: { estado: antes.estado as Estado, abierta: antes.desbloqueada } })
    setPanel(false)
    setViajando(true)
    setFoco(id)
    en(VIAJE, () => setRetenida(null))
    en(VIAJE + TRANSICION, () => setFoco('gestion'))
    en(VIAJE * 2 + TRANSICION, () => setViajando(false))
  }, [])

  const usar = useCallback(() => {
    if (bloqueado) return
    if (lugar === 'gestion') setPanel(true)
    else setCita((c) => (c ?? -1) + 1)
  }, [bloqueado, lugar])

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (bloqueado || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.code === 'KeyE' && cerca) { e.preventDefault(); usar() }
      if (e.code === 'Escape' && lugar !== 'gestion') ir('gestion')
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [bloqueado, cerca, lugar, usar, ir])

  const enSala = lugar !== 'gestion' && foco === lugar ? lugar : null
  const titulo = foco === 'gestion' ? 'Sala de gestión' : `Habitación · ${habitos[foco].nombre}`

  return (
    <div className="juego">
      <Mundo lugar={lugar} ultima={ultima} foco={foco} salas={salas} habitos={habitos} bloqueado={bloqueado} saliendo={saliendo} cerca={cerca} onCerca={onCerca} onUsar={usar} onElegir={ir}
        pildora={!enSala ? 'Usar computadora' : cita === null ? 'Leer cita' : 'Otra cita'}
        cita={enSala && cita !== null ? <Cita id={enSala} habito={habitos[enSala]} pedido={cita} /> : null} />

      <header className="cabecera">
        <h1>{titulo}</h1>
        {enSala && <Volver a="Sala de gestión" tecla="Esc" onClick={() => { if (!bloqueado) ir('gestion') }} />}
        {!panel && <AvisoGuardado />}
      </header>
      {saludo && <p className="saludo" role="status">¡Te veo de vuelta! Vayamos a por esos hábitos.</p>}
      {foco !== 'gestion' && <p className="insignia">{salas[foco].abierta ? `Estado ${salas[foco].estado} de 3` : 'Cerrada'}</p>}
      <footer className="ayuda">
        <span><kbd>W A S D</kbd> o clic: moverte</span>
        <span><kbd>E</kbd> {enSala ? 'otra cita' : 'usar computadora'}</span>
        {lugar === 'gestion' && foco === 'gestion' && Object.values(salas).some((s) => s.abierta) && <span>acercate a una habitación para entrar</span>}
        {enSala && <span>acercate a la baldosa para volver</span>}
      </footer>

      {foco === 'gestion' && !bloqueado && <button className="boton abrir-ayuda" onClick={() => setAyuda(true)}>Ayuda</button>}
      {ayuda && <Ayuda onCerrar={() => setAyuda(false)} />}
      {panel && <Computadora habitos={habitos} onCerrar={() => setPanel(false)} onIr={ir} onCambio={mostrarCambio} />}
      {debug && enSala && (
        <SelectorEstado estado={salas[enSala].estado} forzado={forzado[enSala] !== undefined}
          onEstado={(e) => setForzado((f) => ({ ...f, [enSala]: e }))} />
      )}
    </div>
  )
}
