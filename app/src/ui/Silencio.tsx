// Botón de silencio: siempre visible, también en la intro (spec 26).
export function Silencio({ silenciada, onCambiar }: { silenciada: boolean; onCambiar: () => void }) {
  return (
    <button type="button" className="silencio" aria-pressed={silenciada} onClick={onCambiar}
      aria-label={silenciada ? 'Activar música' : 'Silenciar música'} title={`${silenciada ? 'Activar' : 'Silenciar'} música (M)`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        {silenciada ? <path d="M16 9.5l5 5M21 9.5l-5 5" /> : <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />}
      </svg>
    </button>
  )
}
