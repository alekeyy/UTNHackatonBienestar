import fumar from '../frases/fumar.js'
import celular from '../frases/celular.js'
import sueno from '../frases/sueno.js'
import type { HabitoId } from '../datos/useHabitos'
import type { Estado } from '../mundo/salas'

interface Frases {
  ayuda?: { texto: string; url: string } // acceso a ayuda profesional, siempre visible
  frases: Record<Estado, { texto: () => string }[]>
}
const FRASES: Record<HabitoId, Frases> = { fumar, celular, sueno }

export function Cita({ id, estado, indice }: { id: HabitoId; estado: Estado; indice: number }) {
  const { frases, ayuda } = FRASES[id]
  const lista = frases[estado]
  const i = indice % lista.length // rota en orden, sin repetir hasta pasar por todas
  return (
    <div className="cita" role="status">
      <small>Cita {i + 1} de {lista.length} · estado {estado} · texto de ejemplo</small>
      <p>{lista[i].texto()}</p>
      {ayuda && <a href={ayuda.url} target="_blank" rel="noreferrer">{ayuda.texto}</a>}
    </div>
  )
}
