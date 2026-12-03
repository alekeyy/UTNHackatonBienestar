import { useState } from 'react'
import { Juego } from './Juego'
import { Entrada } from './intro/Entrada'

export default function App() {
  const [dentro, setDentro] = useState(false)
  return dentro ? <Juego /> : <Entrada onIngresar={() => setDentro(true)} />
}
