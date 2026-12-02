import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import type { Estado } from '../habitacion/tipos'
import { Bloqueo } from './Bloqueo'
import { SalaIso } from './SalaIso'
import { armarItems } from './estado'
import type { EstadoDemo, Item } from './estado'
import { SALAS } from './salas'
import type { SalaId } from './salas'

const ULTIMA = SALAS.length - 1
const UMBRAL_ARRASTRE = 8 // px antes de que un gesto cuente como arrastre (y no como click en un botón)

// Salas en fila; se pasa de una a otra deslizando (arrastre/swipe), con flechas, teclado o puntos.
export function Carrusel({ indice, onIndice, estado, demo, velocidad, brillo, bloqueadas, onCargar }: {
  indice: number; onIndice: (i: number) => void; estado: Estado; demo: EstadoDemo; velocidad: number; brillo: number
  bloqueadas: Record<SalaId, boolean>; onCargar: () => void
}) {
  const presets = useMemo(() => Object.fromEntries(SALAS.map((s) => [s.id, armarItems(s.preset)])) as Record<SalaId, Item[]>, [])
  const [arrastre, setArrastre] = useState(0) // px de desplazamiento mientras se arrastra
  const gesto = useRef<{ x: number; t: number; activo: boolean } | null>(null)

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && indice < ULTIMA) onIndice(indice + 1)
      if (e.key === 'ArrowLeft' && indice > 0) onIndice(indice - 1)
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [indice, onIndice])

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesto.current
    if (!g) return
    const dx = e.clientX - g.x
    if (!g.activo && Math.abs(dx) > UMBRAL_ARRASTRE) {
      g.activo = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (!g.activo) return
    const enElBorde = (dx > 0 && indice === 0) || (dx < 0 && indice === ULTIMA)
    setArrastre(enElBorde ? dx * 0.25 : dx) // resistencia en la primera y la última sala
  }

  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesto.current
    gesto.current = null
    if (!g?.activo) return
    const dx = e.clientX - g.x
    const rapido = dx / Math.max(1, performance.now() - g.t) // px/ms: un gesto corto pero veloz también cuenta
    const ancho = e.currentTarget.clientWidth
    if ((dx < -ancho * 0.15 || rapido < -0.5) && indice < ULTIMA) onIndice(indice + 1)
    else if ((dx > ancho * 0.15 || rapido > 0.5) && indice > 0) onIndice(indice - 1)
    setArrastre(0)
  }

  const activa = SALAS[indice]
  return (
    <>
      <div className="carrusel" onPointerDown={(e) => { gesto.current = { x: e.clientX, t: performance.now(), activo: false } }}
        onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar}>
        <div className="carrusel-pista" style={{
          transform: `translateX(calc(${-indice * 100}% + ${arrastre}px))`,
          transition: arrastre ? 'none' : 'transform .6s cubic-bezier(.22,.8,.25,1)',
        }}>
          {SALAS.map((sala, i) => (
            <div key={sala.id} className="slide" aria-hidden={i !== indice}>
              <SalaIso sala={sala} estado={estado} velocidad={velocidad} brillo={brillo} visible={Math.abs(i - indice) <= 1}
                items={sala.editable ? demo.items : presets[sala.id]} piso={sala.editable ? demo.piso : sala.piso}
                base={sala.editable && !demo.ocultarBase} />
              <Bloqueo visible={bloqueadas[sala.id]} sala={sala} onCargar={onCargar} />
            </div>
          ))}
        </div>
      </div>

      <nav className="nav-salas" aria-label="Salas">
        <button className="flecha" aria-label="Sala anterior" disabled={indice === 0} onClick={() => onIndice(indice - 1)}>‹</button>
        <div className="nav-centro">
          <span className="nombre">{activa.nombre}{bloqueadas[activa.id] ? ' · cerrada' : ''}</span>
          <div className="puntos">
            {SALAS.map((s, i) => (
              <button key={s.id} className={i === indice ? 'punto on' : 'punto'} aria-label={s.nombre} onClick={() => onIndice(i)} />
            ))}
          </div>
        </div>
        <button className="flecha" aria-label="Sala siguiente" disabled={indice === ULTIMA} onClick={() => onIndice(indice + 1)}>›</button>
      </nav>
    </>
  )
}
