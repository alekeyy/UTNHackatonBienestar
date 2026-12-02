import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { NeutralToneMapping } from 'three'
import { Habitacion } from '../habitacion/Habitacion'
import type { Estado } from '../habitacion/tipos'
import { Muebles } from './Muebles'
import { Piso } from './Piso'
import { CamaraIso, Fondo } from './Vista'
import type { Item } from './estado'
import type { SalaDef } from './salas'

// Una sala vista en isométrica, en su propio <Canvas>: cada una necesita sus luces, niebla y fondo, y esos son globales por escena.
export function SalaIso({ sala, items, piso, base, estado, velocidad, brillo, visible }: {
  sala: SalaDef; items: Item[]; piso: string; base: boolean; estado: Estado; velocidad: number; brillo: number
  visible: boolean // fuera de pantalla (a más de una sala de distancia) no se dibuja
}) {
  // base = mostrar los props originales de la config y la ventana; las salas de prueba nunca los traen
  const config = useMemo(() => (base ? sala.config : { ...sala.config, props: [] }), [base, sala.config])
  return (
    <Canvas gl={{ toneMapping: NeutralToneMapping }} shadows="percentage" frameloop={visible ? 'always' : 'never'}>
      <Habitacion config={config} estado={estado} velocidad={velocidad} brillo={brillo} ventana={base} />
      <Piso id={piso} />
      <Muebles items={items} />
      <CamaraIso />
      <Fondo arriba={sala.fondo[0]} abajo={sala.fondo[1]} />
    </Canvas>
  )
}
