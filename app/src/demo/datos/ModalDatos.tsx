import { useMemo, useState } from 'react'
import { hoy } from './repositorio'
import type { Registro } from './repositorio'
import type { SalaDef } from '../salas'

const CHIPS = 4 // hoy + 3 días anteriores (entran en una sola fila)
const etiqueta = (atras: number) =>
  atras === 0 ? 'Hoy' : atras === 1 ? 'Ayer' : new Date(Date.now() - atras * 864e5).toLocaleDateString('es', { weekday: 'short', day: 'numeric' })

const diaCorto = (atras: number) => (atras === 0 ? 'Hoy' : new Date(Date.now() - atras * 864e5).toLocaleDateString('es', { weekday: 'short' }))

// Pop-up de carga, con el aspecto del cuadro de diálogo de la referencia (crema, borde salmón, texto rojizo).
export function ModalDatos({ sala, registros, onGuardar, onCerrar }: {
  sala: SalaDef; registros: Registro[]; onGuardar: (r: Registro) => Promise<void>; onCerrar: () => void
}) {
  const [fecha, setFecha] = useState(hoy())
  const [edicion, setEdicion] = useState<number | null>(null) // lo que tipeó la persona; null = mostrar el valor ya guardado
  const [guardado, setGuardado] = useState(false)

  const porFecha = useMemo(() => new Map(registros.map((r) => [r.fecha, r.valor])), [registros])
  const existente = porFecha.get(fecha)
  const valor = edicion ?? existente ?? 0 // si el día ya tiene dato se precarga para editarlo (spec 02)
  const primera = registros.length === 0
  const valido = fecha !== '' && fecha <= hoy() && valor >= 0 // no se carga el futuro

  const elegir = (f: string) => { setFecha(f || hoy()); setEdicion(null); setGuardado(false) }
  const poner = (v: number) => { setEdicion(Math.max(0, Math.round(v * 10) / 10)); setGuardado(false) }

  const guardar = async () => {
    await onGuardar({ fecha, valor })
    setEdicion(null)
    setGuardado(true)
    if (primera) onCerrar() // el primer día abre la sala: se vuelve al cuarto para ver cómo se desbloquea
  }

  const semana = Array.from({ length: 7 }, (_, i) => 6 - i).map((atras) => ({ atras, v: porFecha.get(hoy(atras)) }))
  const maximo = Math.max(1, ...semana.map((d) => d.v ?? 0))

  return (
    // stopPropagation: escribir acá no debe mover la cámara ni cambiar el estado 1/2/3
    <div className="modal-fondo" onClick={onCerrar} onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') onCerrar() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Cargar día" tabIndex={-1} autoFocus onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" aria-label="Cerrar" onClick={onCerrar}>×</button>
        <span className="modal-sala">{sala.nombre}</span>
        <h2>{primera ? 'Tu primer día' : 'Cargar día'}</h2>
        {primera && <p className="modal-nota">Al guardarlo, esta habitación se abre.</p>}

        <div className="chips">
          {Array.from({ length: CHIPS }, (_, atras) => (
            <button key={atras} className={fecha === hoy(atras) ? 'chip on' : 'chip'} onClick={() => elegir(hoy(atras))}>
              {etiqueta(atras)}{porFecha.has(hoy(atras)) && <i className="tiene" />}
            </button>
          ))}
        </div>
        <label className="otra-fecha">Otra fecha
          <input type="date" value={fecha} max={hoy()} onChange={(e) => elegir(e.target.value)} />
        </label>

        <p className="modal-unidad">{sala.unidad}</p>
        <div className="stepper">
          <button aria-label="Menos" onClick={() => poner(valor - sala.paso)}>−</button>
          <input className="valor" type="number" min={0} step={sala.paso} value={valor}
            onChange={(e) => poner(Number.isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)} />
          <button aria-label="Más" onClick={() => poner(valor + sala.paso)}>+</button>
        </div>

        <button className="boton-juego" disabled={!valido} onClick={guardar}>{existente !== undefined ? 'Guardar cambios' : 'Guardar'}</button>
        {guardado && <p className="modal-ok">¡Listo! Día guardado.</p>}

        <h3>Últimos 7 días</h3>
        <div className="barras">
          {semana.map(({ atras, v }) => (
            <div key={atras} className={v === undefined ? 'barra vacia' : 'barra'} title={v === undefined ? 'sin dato' : String(v)}>
              <b>{v ?? '–'}</b>
              <i style={v === undefined ? undefined : { height: `${Math.max(8, (v / maximo) * 100)}%` }} />
              <span>{diaCorto(atras)}</span>
            </div>
          ))}
        </div>
        <p className="modal-nota">Un número por día. Podés editar días anteriores. Un día sin dato no cuenta como malo.</p>
      </div>
    </div>
  )
}
