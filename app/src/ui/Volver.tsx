import { P } from '../mundo/paleta'

// Botón de navegación: un bloque isométrico como las plataformas, con la flecha dibujada sobre su cara de arriba.
export function Volver({ a, onClick, chico = false, tecla }: { a: string; onClick: () => void; chico?: boolean; tecla?: string }) {
  return (
    <button type="button" className={chico ? 'volver chico' : 'volver'} onClick={onClick}>
      <svg viewBox="0 0 64 58" aria-hidden="true">
        <polygon className="volver-sombra" points="32,22 62,39 32,56 2,39" fill={P.sombra} />
        <g className="volver-bloque">
          <polygon points="2,19 32,36 32,50 2,33" fill={P.losaIzq} />
          <polygon points="62,19 32,36 32,50 62,33" fill={P.losaDer} />
          <polygon className="volver-cara" points="32,2 62,19 32,36 2,19" />
          <path d="M44 25.8 20 12.2M31 12.2H20v6.3" fill="none" stroke={P.texto} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <span>{a}</span>
      {tecla && <kbd>{tecla}</kbd>}
    </button>
  )
}
