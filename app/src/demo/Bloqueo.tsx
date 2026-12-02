import type { SalaDef } from './salas'

// Capa "habitación cerrada": cubre la sala mientras el usuario no tenga ningún día cargado (spec 02: cargá tu primer día).
// Al guardar el primer día pasa a `abierto` y se desvanece (transición CSS).
export function Bloqueo({ visible, sala, onCargar }: { visible: boolean; sala: SalaDef; onCargar: () => void }) {
  return (
    <div className={visible ? 'bloqueo' : 'bloqueo abierto'} aria-hidden={!visible}>
      <svg viewBox="0 0 120 150" role="img" aria-label="Candado">
        <path d="M30 70 V48 a30 30 0 0 1 60 0 V70" fill="none" stroke="#bf4e50" strokeWidth="13" strokeLinecap="round" />
        <rect x="14" y="66" width="92" height="76" rx="16" fill="#f8a480" stroke="#bf4e50" strokeWidth="6" />
        <circle cx="60" cy="97" r="10" fill="#bf4e50" />
        <rect x="55" y="100" width="10" height="24" rx="5" fill="#bf4e50" />
      </svg>
      <h2>Habitación cerrada</h2>
      <p>Cargá tu primer día de {sala.unidad.toLowerCase()} para abrirla.</p>
      <button className="boton-juego" onClick={onCargar} tabIndex={visible ? 0 : -1}>Cargar mi primer día</button>
    </div>
  )
}
