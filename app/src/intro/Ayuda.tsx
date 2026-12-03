import { useEffect, useRef, useState } from 'react'
import { Escena } from './Escena'
import { AYUDA } from './escenas'
import './intro.css'

const PASOS = [
  { titulo: 'Bienvenido a la oficina del bienestar.', texto: 'Acá vamos a trackear aquellos hábitos que queremos cambiar.', aviso: false },
  { titulo: '¿Cómo?', texto: 'Vía la sala de gestión, donde poseemos una computadora que será la encargada de conocer nuestros hábitos.', aviso: true },
  { titulo: 'Para tener en cuenta', texto: 'Una vez cargados podés visitar las habitaciones, donde se refleja el avance de tus objetivos, así como charlar con tu Bene-buddy.', aviso: true },
]
const POR_LETRA = 28 // ms

// Bienvenida a la sala de gestión; se puede volver a abrir con el botón Ayuda. El texto se escribe solo.
export function Ayuda({ onCerrar }: { onCerrar: () => void }) {
  const [paso, setPaso] = useState(0)
  const [letras, setLetras] = useState(0)
  const ref = useRef<HTMLDialogElement>(null)
  const { titulo, texto, aviso } = PASOS[paso]
  const escribiendo = letras < texto.length

  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])
  useEffect(() => {
    if (!escribiendo) return
    const t = window.setTimeout(() => setLetras((n) => n + 1), POR_LETRA)
    return () => clearTimeout(t)
  }, [letras, escribiendo])

  const seguir = () => {
    if (paso === PASOS.length - 1) return onCerrar()
    setPaso(paso + 1)
    setLetras(0)
  }

  return (
    <dialog ref={ref} className="bienvenida" aria-labelledby="titulo-ayuda" onCancel={(e) => { e.preventDefault(); onCerrar() }}>
      <Escena dibujar={AYUDA[paso]} />
      <div className="panel-cuerpo bienvenida-texto">
        <h2 id="titulo-ayuda">{aviso && <i aria-hidden="true">!</i>}{titulo}</h2>
        {/* el texto completo, invisible, reserva el lugar para que el cuadro no salte; clic para completarlo */}
        <p className="escrito" aria-label={texto} onClick={() => setLetras(texto.length)}>
          <span aria-hidden="true">{texto.slice(0, letras)}</span>
          <span aria-hidden="true" className="pendiente">{texto.slice(letras)}</span>
        </p>
        <div className="acciones">
          <button className="boton lleno" onClick={seguir}>{paso === PASOS.length - 1 ? 'Empezar' : 'Siguiente'}</button>
          <button className="boton enlace" onClick={onCerrar}>Cerrar</button>
          <span className="nota">{paso + 1} de {PASOS.length}</span>
        </div>
      </div>
    </dialog>
  )
}
