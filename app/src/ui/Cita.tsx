import fumar from '../frases/fumar.js'
import celular from '../frases/celular.js'
import sueno from '../frases/sueno.js'
import { useState } from 'react'
import { citasPara, datosDeCita, elegirCita } from '../datos/citas.js'
import type { Habito, HabitoId } from '../datos/useHabitos'

type Datos = ReturnType<typeof datosDeCita>
interface Frases {
  personaje: string
  ayuda?: { texto: string; url: string } // acceso a ayuda profesional, siempre visible
  citas: { si?: (d: Datos) => boolean; texto: (d: Datos) => string; fuente?: { nombre: string; url?: string } }[]
}
const FRASES: Record<HabitoId, Frases> = { fumar, celular, sueno }

// `pedido` sube cada vez que la persona pide otra cita: entonces se elige otra al azar, distinta de la que se ve.
export function Cita({ id, habito, pedido }: { id: HabitoId; habito: Habito; pedido: number }) {
  const { personaje, citas, ayuda } = FRASES[id]
  const datos = datosDeCita(habito)
  const lista = citasPara(citas, datos)
  const [vista, setVista] = useState(() => ({ pedido, indice: elegirCita(null, lista.length) }))
  if (vista.pedido !== pedido) setVista({ pedido, indice: elegirCita(vista.indice, lista.length) })
  const i = vista.indice % lista.length // la lista puede achicarse si cambian los datos
  const { texto, fuente } = lista[i]
  return (
    <div className="cita" role="status">
      <small>{personaje} · cita {i + 1} de {lista.length}</small>
      <p>{texto(datos)}</p>
      {fuente && <small>{fuente.url
        ? <a href={fuente.url} target="_blank" rel="noreferrer">Fuente: {fuente.nombre}</a>
        : `Cálculo con ${fuente.nombre}`}</small>}
      {ayuda && <div><a href={ayuda.url} target="_blank" rel="noreferrer">{ayuda.texto}</a></div>}
    </div>
  )
}
