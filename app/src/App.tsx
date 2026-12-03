import { useCallback, useEffect, useState } from 'react'
import { Juego } from './Juego'
import { Entrada } from './intro/Entrada'
import { almacen } from './datos/instancia'
import { musica } from './musica/motor'
import { crearPreferenciaSilencio } from './musica/silencio.js'
import { Silencio } from './ui/Silencio'

const preferencia = crearPreferenciaSilencio()
const estaEscribiendo = (e: KeyboardEvent) => e.target instanceof HTMLElement && (e.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName))

// La intro y la bienvenida (Ayuda) se ven solo en la primera entrada; después se entra directo.
export default function App() {
  const [primeraVez] = useState(() => !almacen.introVista())
  const [dentro, setDentro] = useState(!primeraVez)
  const [silenciada, setSilenciada] = useState(() => preferencia.estaSilenciada())

  const alternarSilencio = useCallback(() => {
    const nueva = !silenciada
    musica.silenciar(nueva)
    if (!nueva) musica.arrancar() // el clic o la tecla ya son el gesto que pide el navegador
    setSilenciada(nueva)
  }, [silenciada])

  // El navegador no deja sonar nada hasta el primer gesto de la persona. En silencio, no se crea el audio.
  useEffect(() => {
    preferencia.guardarSilencio(silenciada)
    musica.silenciar(silenciada)
    if (silenciada) return
    const arrancar = () => musica.arrancar()
    window.addEventListener('pointerdown', arrancar, { once: true })
    window.addEventListener('keydown', arrancar, { once: true })
    return () => { window.removeEventListener('pointerdown', arrancar); window.removeEventListener('keydown', arrancar) }
  }, [silenciada])

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.code !== 'KeyM' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || estaEscribiendo(e)) return
      alternarSilencio()
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [alternarSilencio])

  return (
    <>
      {dentro
        ? <Juego ayudaInicial={primeraVez} />
        : <Entrada onIngresar={() => { almacen.marcarIntroVista(); setDentro(true) }} />}
      <Silencio silenciada={silenciada} onCambiar={alternarSilencio} />
    </>
  )
}
