import type { ActionDispatch } from 'react'
import { ESCENA_REFERENCIA, OBJETOS } from './objetos/registro'
import { PISOS } from './pisos'
import type { Accion, EstadoDemo } from './estado'

export function PanelObjetos({ estado, dispatch }: { estado: EstadoDemo; dispatch: ActionDispatch<[Accion]> }) {
  const cuantos = (id: string) => estado.items.filter((i) => i.tipo === id).length
  return (
    <div className="hud panel" style={{ top: 96, left: 12 }}>
      <b>Objetos</b>
      <div>
        {OBJETOS.map((o) => (
          <button key={o.id} onClick={() => dispatch({ t: 'agregar', tipo: o.id })}>
            + {o.nombre}{cuantos(o.id) ? ` (${cuantos(o.id)})` : ''}
          </button>
        ))}
      </div>
      <div>
        <button onClick={() => dispatch({ t: 'quitarUltimo' })}>Quitar último</button>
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
    </div>
  )
}
