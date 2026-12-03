import { useEffect, useRef, useState } from 'react'
import { almacen } from '../datos/instancia'
import { recomendar, sumarDias, validarConfiguracion } from '../datos/index.js'
import type { Habito, HabitoId } from '../datos/useHabitos'
import { AvisoGuardado } from './AvisoGuardado'
import { Contador } from './Contador'
import { IconoHabito } from './Iconos'
import { Volver } from './Volver'

const ORDEN: HabitoId[] = ['fumar', 'celular', 'sueno']
const PROMEDIO_INICIAL: Record<HabitoId, number> = { fumar: 10, celular: 5, sueno: 6 } // desde dónde arranca el contador
const CHIPS = 5 // hoy + 4 días: los que se cargan en vivo en la demo
const paso = (h: Habito) => (h.entero ? 1 : 0.5)
const num = (n: number) => n.toLocaleString('es', { maximumFractionDigits: 1 })
const mensaje = (e: unknown) => (e instanceof Error ? e.message : 'No se pudo guardar.')

export function Computadora({ habitos, onCerrar, onIr, onCambio }: {
  habitos: Record<HabitoId, Habito>; onCerrar: () => void; onIr: (id: HabitoId) => void
  onCambio: (id: HabitoId, antes: { estado: number; desbloqueada: boolean }) => void // un dato cambió la habitación
}) {
  const [id, setId] = useState<HabitoId | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { // <dialog> nativo: atrapa el foco y bloquea lo de atrás
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])
  const habito = id && habitos[id]

  return (
    <dialog ref={ref} className="panel" aria-labelledby="titulo-panel" onCancel={(e) => { e.preventDefault(); onCerrar() }}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar() }}>
      <div className="panel-cuerpo">
        <AvisoGuardado />
        {!habito ? (
          <>
            <h2 id="titulo-panel">¿Qué hábito querés tratar?</h2>
            <div className="tarjetas">
              {ORDEN.map((h) => (
                <button key={h} className="tarjeta" onClick={() => setId(h)}>
                  <IconoHabito id={h} />
                  {habitos[h].nombre}
                </button>
              ))}
            </div>
            <div className="acciones"><button className="boton" onClick={onCerrar}>Cerrar</button></div>
          </>
        ) : (
          <>
            <div className="panel-cabeza">
              <Volver chico a="Hábitos" onClick={() => setId(null)} />
              <button className="boton chico" onClick={onCerrar}>Cerrar</button>
            </div>
            <h2 id="titulo-panel">{habito.nombre}</h2>
            {habito.configurado
              ? <Carga habito={habito} onIr={() => onIr(habito.id as HabitoId)} onCambio={(antes) => onCambio(habito.id as HabitoId, antes)} />
              : <Declaracion habito={habito} />}
          </>
        )}
      </div>
    </dialog>
  )
}

function Declaracion({ habito }: { habito: Habito }) {
  const id = habito.id as HabitoId
  const [promedio, setPromedio] = useState(PROMEDIO_INICIAL[id])
  const [grupo, setGrupo] = useState<string | null>(null)
  const [propia, setPropia] = useState<number | null>(null) // objetivo puesto a mano
  const [confirmando, setConfirmando] = useState(false)
  const [error, setError] = useState('')

  const recos = recomendar(id, promedio)
  const elegida = recos.find((r) => r.id === grupo) ?? recos[0] // por defecto, el cambio más chico
  const meta = propia ?? elegida?.meta ?? promedio

  const continuar = () => {
    try {
      validarConfiguracion(id, { puntoDePartida: promedio, meta })
      setError('')
      setConfirmando(true)
    } catch (e) { setError(mensaje(e)) }
  }
  const confirmar = () => {
    try { almacen.configurarHabito(id, { puntoDePartida: promedio, meta }) } catch (e) { setError(mensaje(e)) }
  }

  if (confirmando) {
    return (
      <>
        <p className="resumen">De <b>{num(promedio)}</b> a <b>{num(meta)}</b> {habito.unidad} por día.</p>
        <p className="nota">Una vez confirmado no se puede cambiar. Si te equivocás, podés reiniciar el hábito y empezar de cero.</p>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="acciones">
          <button className="boton lleno" autoFocus onClick={confirmar}>Confirmar</button>
          <button className="boton" onClick={() => setConfirmando(false)}>Revisar</button>
        </div>
      </>
    )
  }

  const limites = { min: habito.min, max: habito.max, paso: paso(habito), unidad: habito.unidad }
  return (
    <>
      <Contador etiqueta="Tu promedio por día, hoy" valor={promedio} {...limites}
        onCambio={(v) => { setPromedio(v); setPropia(null); setError('') }} />

      <fieldset className="recos">
        <legend>¿Cuánto querés cambiar?</legend>
        {recos.map((r) => (
          <button key={r.id} type="button" className="reco" aria-pressed={meta === r.meta}
            onClick={() => { setGrupo(r.id); setPropia(null); setError('') }}>
            <b>{r.nombre}</b>
            <span>{r.detalle}</span>
            <i>{num(promedio)} → {num(r.meta)}</i>
          </button>
        ))}
        {recos.length === 0 && <p className="nota">Con este promedio no tenemos una recomendación. Elegí vos el objetivo.</p>}
      </fieldset>

      <Contador etiqueta="Tu objetivo por día" valor={meta} {...limites} onCambio={(v) => { setPropia(v); setError('') }} />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="acciones"><button className="boton lleno" onClick={continuar}>Continuar</button></div>
    </>
  )
}

function Carga({ habito, onIr, onCambio }: {
  habito: Habito; onIr: () => void; onCambio: (antes: { estado: number; desbloqueada: boolean }) => void
}) {
  const id = habito.id as HabitoId
  const hoy = almacen.hoy()
  const [fecha, setFecha] = useState(hoy)
  const [edicion, setEdicion] = useState<number | null>(null)
  const [aviso, setAviso] = useState('')
  const [error, setError] = useState('')
  const [reiniciando, setReiniciando] = useState(false)
  const [modificando, setModificando] = useState(false)

  const guardado = almacen.obtenerRegistro(id, fecha)
  // sin dato ese día: arranca del último valor cargado, para llegar en pocos toques
  const valor = edicion ?? guardado ?? almacen.serieParaCurva(id).at(-1)?.valor ?? habito.puntoDePartida ?? 0
  // día con dato: se muestra el valor guardado hasta tocar "Modificar" (spec 21)
  const cargado = guardado !== null && !modificando
  const cuando = fecha === hoy ? 'Hoy' : new Date(`${fecha}T12:00`).toLocaleDateString('es', { weekday: 'long' })

  const elegir = (f: string) => { setFecha(f || hoy); setEdicion(null); setModificando(false); setAviso(''); setError('') }
  const cancelar = () => { setEdicion(null); setModificando(false); setError('') }
  const guardar = () => {
    try {
      const r = almacen.guardarRegistro(id, fecha, valor)
      setEdicion(null)
      setModificando(false)
      setError('')
      setAviso(almacen.sePierdeAlRecargar() ? '' : '¡Listo! Día guardado.')
      if (r.cambioDeEstado) onCambio(r.antes)
    } catch (e) { setError(mensaje(e)); setAviso('') }
  }

  if (reiniciando) {
    return (
      <>
        <p className="resumen">¿Reiniciar {habito.nombre}?</p>
        <p className="nota">Se borran tu promedio, tu objetivo, todos los días cargados y el trofeo. La habitación vuelve a estar cerrada.</p>
        <div className="acciones">
          <button className="boton" autoFocus onClick={() => setReiniciando(false)}>No, volver</button>
          <button className="boton peligro" onClick={() => almacen.borrarHabito(id)}>Sí, reiniciar</button>
        </div>
      </>
    )
  }

  return (
    <>
      <dl className="declarado">
        <div><dt>Promedio declarado</dt><dd>{num(habito.puntoDePartida ?? 0)}</dd></div>
        <div><dt>Objetivo</dt><dd>{num(habito.meta ?? 0)}</dd></div>
      </dl>
      {!habito.desbloqueada && <p className="nota">Cargá tu primer día: al guardarlo, se abre tu habitación.</p>}

      <div className="chips" role="group" aria-label="Día">
        {Array.from({ length: CHIPS }, (_, atras) => {
          const f = sumarDias(hoy, -atras)
          const nombre = atras === 0 ? 'Hoy' : atras === 1 ? 'Ayer' : new Date(`${f}T12:00`).toLocaleDateString('es', { weekday: 'short', day: 'numeric' })
          return (
            <button key={f} className="chip" aria-pressed={f === fecha} onClick={() => elegir(f)}>
              {nombre}{almacen.obtenerRegistro(id, f) !== null && <i role="img" aria-label="con dato" />}
            </button>
          )
        })}
        <input type="date" aria-label="Otra fecha" value={fecha} max={hoy} onChange={(e) => elegir(e.target.value)} />
      </div>

      {cargado ? (
        <>
          <p className="ok" role="status">{cuando} ya cargaste: {num(guardado)} {habito.unidad} ✓</p>
          <div className="acciones">
            <button className="boton" onClick={() => { setEdicion(guardado); setModificando(true); setAviso(''); setError('') }}>Modificar</button>
          </div>
        </>
      ) : (
        <>
          <Contador etiqueta={guardado === null ? 'Cuánto fue' : 'Editá el valor de ese día'} unidad={habito.unidad} valor={valor}
            min={habito.min} max={habito.max} paso={paso(habito)} onCambio={(v) => { setEdicion(v); setAviso(''); setError('') }} />
          {error && <p className="error" role="alert">{error}</p>}
          <p className="ok" role="status">{aviso}</p>
          <div className="acciones">
            <button className="boton lleno" onClick={guardar}>{guardado === null ? 'Guardar' : 'Guardar cambios'}</button>
            {guardado !== null && <button className="boton" onClick={cancelar}>Cancelar</button>}
          </div>
        </>
      )}
      <div className="acciones">
        {habito.desbloqueada && <button className="boton" onClick={onIr}>Ir a la habitación</button>}
        <button className="boton enlace" onClick={() => setReiniciando(true)}>Reiniciar hábito</button>
      </div>
      <p className="nota">Un día sin dato no cuenta como malo.</p>
    </>
  )
}
