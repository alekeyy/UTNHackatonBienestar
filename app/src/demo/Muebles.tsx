import { porId } from './objetos/registro'
import type { Item } from './estado'

export function Muebles({ items }: { items: Item[] }) {
  return (
    <>
      {items.map((i) => (
        <group key={i.uid} position={i.col.pos} rotation={[0, i.col.rotY, 0]} scale={i.col.escala}>
          {porId(i.tipo)?.dibujar(i.variante)}
        </group>
      ))}
    </>
  )
}
