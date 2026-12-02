import type { ActionDispatch } from 'react'
import { ESCENA_REFERENCIA, OBJETOS } from './objetos/registro'
import { PISOS } from './pisos'
import type { Accion, EstadoDemo } from './estado'
import type { SalaDef } from './salas'
import type { Vista } from './Vista'

export function PanelObjetos({ estado, dispatch, vista, onVista, activa, onReiniciar }: {
  estado: EstadoDemo; dispatch: ActionDispatch<[Accion]>; vista: Vista; onVista: (v: Vista) => void
  activa: SalaDef; onReiniciar: () => void
}) {
  const puesto = (id: string) => estado.items.some((i) => i.tipo === id)
  return (
    <div className="hud panel" style={{ top: 96, left: 12 }}>
      <div>
        <b>Vista</b>{' '}
        <button className={vista === 'iso' ? 'on' : ''} onClick={() => onVista('iso')}>Isométrica</button>
        <button className={vista === 'primera' ? 'on' : ''} onClick={() => onVista('primera')}>Primera persona</button>
      </div>

      {activa.editable ? (
        <>
          <b>Objetos <small>(1 de cada uno, click otra vez para sacar)</small></b>
          <div>
            {OBJETOS.map((o) => (
              <button key={o.id} className={puesto(o.id) ? 'on' : ''} aria-pressed={puesto(o.id)} onClick={() => dispatch({ t: 'alternar', tipo: o.id })}>
                {puesto(o.id) ? '✓ ' : '+ '}{o.nombre}
              </button>
            ))}
          </div>
          <div>
            <button onClick={() => dispatch({ t: 'vaciar' })}>Vaciar</button>
            <button onClick={() => dispatch({ t: 'escena', ids: ESCENA_REFERENCIA })}>Escena de referencia</button>
            <button onClick={() => dispatch({ t: 'aleatorizar', azar: Math.random })}>Aleatorizar</button>
          </div>
          <b>Piso</b>
          <div>
            {PISOS.map((p) => (
              <button key={p.id} className={p.id === estado.piso ? 'on' : ''} onClick={() => dispatch({ t: 'piso', id: p.id })}>
                {p.nombre}
              </button>
            ))}
          </div>
          <label>
            <input type="checkbox" checked={estado.ocultarBase} onChange={() => dispatch({ t: 'base' })} /> Ocultar muebles base
          </label>
        </>
      ) : (
        <small>Sala de prueba «{activa.nombre}»: objetos fijos, sirve para probar el deslizamiento entre salas.</small>
      )}

      <button onClick={onReiniciar}>Simular usuario nuevo ({activa.nombre})</button>
    </div>
  )
}
