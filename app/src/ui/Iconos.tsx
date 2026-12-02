import type { HabitoId } from '../datos/useHabitos'

const TRAZOS: Record<HabitoId, string> = {
  fumar: 'M3 16h15v4H3zM21 16v4M15 13c0-4 4-3 4-6M17 3c-1 3 4 3 4 8',
  celular: 'M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2',
  sueno: 'M20 14.5A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10.5z',
}

export const IconoHabito = ({ id }: { id: HabitoId }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={TRAZOS[id]} />
  </svg>
)
