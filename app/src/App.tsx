import { useState } from 'react'
import { Juego } from './Juego'
import { Entrada } from './intro/Entrada'
import { almacen } from './datos/instancia'

// La intro y la bienvenida (Ayuda) se ven solo en la primera entrada; después se entra directo.
export default function App() {
  const [primeraVez] = useState(() => !almacen.introVista())
  const [dentro, setDentro] = useState(!primeraVez)
  if (!dentro) {
    return <Entrada onIngresar={() => { almacen.marcarIntroVista(); setDentro(true) }} />
  }
  return <Juego ayudaInicial={primeraVez} />
}
