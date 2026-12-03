import type { Estado } from '../mundo/salas'

// Herramienta de debug (?debug=1): fija el estado visual de la habitación actual sin tocar los datos.
export function SelectorEstado({ estado, forzado, onEstado }: {
  estado: Estado; forzado: boolean; onEstado: (e: Estado | undefined) => void
}) {
  return (
    <div className="debug">
      {([1, 2, 3] as const).map((n) => (
        <button key={n} className="chip" aria-pressed={forzado && n === estado} onClick={() => onEstado(n)}>{n}</button>
      ))}
      <button className="chip" aria-pressed={!forzado} onClick={() => onEstado(undefined)}>Datos</button>
    </div>
  )
}
