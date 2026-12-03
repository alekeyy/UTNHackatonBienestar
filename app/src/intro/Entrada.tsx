import { useEffect, useState } from 'react'
import { Escena } from './Escena'
import { INTRO } from './escenas'
import './intro.css'

// demora: ms antes de la primera palabra. dura: ms hasta pasar sola (la última espera el botón).
const PANTALLAS = [
  { texto: 'Bienvenido a Bene Stare', demora: 3200, porPalabra: 450, dura: 8200 },
  { texto: 'Estamos acá para cambiar.', demora: 0, porPalabra: 260, dura: 4400 },
  { texto: 'Solo si tenés la fuerza que requiere.', demora: 0, porPalabra: 260, dura: 5600 },
  { texto: '¿Cuento con vos?', demora: 0, porPalabra: 260, dura: 0 },
]
const ULTIMA = PANTALLAS.length - 1

// Intro: cuatro escenas cuyo texto va apareciendo. Pasan solas o con clic; la última invita a ingresar.
export function Entrada({ onIngresar }: { onIngresar: () => void }) {
  const [i, setI] = useState(0)
  const { texto, demora, porPalabra, dura } = PANTALLAS[i]
  const palabras = texto.split(' ')

  useEffect(() => {
    if (!dura) return
    const t = window.setTimeout(() => setI((n) => n + 1), dura)
    return () => clearTimeout(t)
  }, [dura, i])

  return (
    <main className="entrada" onClick={() => setI((n) => Math.min(n + 1, ULTIMA))}>
      <Escena dibujar={INTRO[i]} />
      <div className="entrada-texto" key={i}>
        <h1 aria-live="polite">
          {palabras.map((p, n) => <span key={n} style={{ animationDelay: `${demora + n * porPalabra}ms` }}>{p} </span>)}
        </h1>
        {i === ULTIMA && <button className="boton lleno" onClick={onIngresar}>Ingresar</button>}
      </div>
      {i < ULTIMA && <button className="boton enlace saltar" onClick={(e) => { e.stopPropagation(); setI(ULTIMA) }}>Saltar intro</button>}
    </main>
  )
}
