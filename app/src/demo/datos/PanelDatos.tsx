import { useState } from 'react'
import { hoy } from './repositorio'
import type { Registro, RepositorioDatos } from './repositorio'

export function PanelDatos({ repo }: { repo: RepositorioDatos }) {
  const [abierto, setAbierto] = useState(false)
  const [registros, setRegistros] = useState<Registro[]>([])
  const [fecha, setFecha] = useState(hoy())
  const [valor, setValor] = useState('')

  const recargar = () => repo.listar().then(setRegistros)
  const abrir = () => { document.exitPointerLock?.(); void recargar(); setAbierto(true) }
  const guardar = async () => {
    await repo.guardar({ fecha, valor: Number(valor) })
    setValor('')
    await recargar()
  }
  const valido = valor !== '' && Number(valor) >= 0 && fecha <= hoy() // no se carga el futuro

  return (
    <>
      <div className="hud" style={{ bottom: 12, right: 12 }}>
        <button onClick={abrir}>Cargar datos</button>
      </div>
      {abierto && (
        // stopPropagation: escribir acá no debe mover la cámara ni cambiar el estado 1/2/3
        <div className="modal-fondo" onKeyDown={(e) => e.stopPropagation()}>
          <div className="modal">
            <h3>Cargar datos del día</h3>
            <label>Fecha <input type="date" value={fecha} max={hoy()} onChange={(e) => setFecha(e.target.value)} /></label>
            <label>Cigarrillos <input type="number" min={0} value={valor} onChange={(e) => setValor(e.target.value)} /></label>
            <div>
              <button disabled={!valido} onClick={guardar}>Guardar</button>
              <button onClick={() => setAbierto(false)}>Cerrar</button>
            </div>
            <h4>Días cargados</h4>
            <ul>{registros.map((r) => <li key={r.fecha}>{r.fecha}: <b>{r.valor}</b></li>)}</ul>
          </div>
        </div>
      )}
    </>
  )
}
