import { useMemo } from 'react'
import type { ReactNode, RefObject } from 'react'
import { Html } from '@react-three/drei'
import { Color, MeshBasicMaterial } from 'three'
import { Humo } from './Humo'
import { COMUNES } from './comunes'
import { CONTENIDO } from './habitaciones'
import { LADO } from './movimiento'
import { P } from './paleta'
import { useColor } from './animacion'
import { Aparece, Plataforma } from './Plataforma'
import { ESCALA_LEJOS, PERSONAJE } from './salas'
import type { Estado, Sala } from './salas'

const PARED = 2.87
const M = LADO / 2
const CAJA = { ancho: LADO, alto: PARED, profundidad: LADO }

// Estado 1 oscuro y apagado, estado 3 claro y vivo, mismo matiz: se distinguen también en escala de grises.
const tono = (hex: string, e: Estado) => {
  const c = new Color(hex)
  if (e === 1) c.offsetHSL(0, -0.05, -0.07)
  if (e === 3) c.offsetHSL(0, 0.04, 0.07)
  return `#${c.getHexString()}`
}

const [gr, gi, gt] = [P.bloqueLejosDer, P.bloqueLejosIzq, P.bloqueLejos].map((color) => new MeshBasicMaterial({ color }))
const GRIS = [gr, gr, gt, gt, gi, gi]

function Paredes({ sala, estado }: { sala: Sala; estado: Estado }) {
  const izq = useColor(tono(sala.izq, estado))
  const der = useColor(tono(sala.der, estado))
  return (
    <>
      <mesh position={[-M, PARED / 2, 0]} rotation={[0, Math.PI / 2, 0]} material={izq}><planeGeometry args={[LADO, PARED]} /></mesh>
      <mesh position={[0, PARED / 2, -M]} material={der}><planeGeometry args={[LADO, PARED]} /></mesh>
    </>
  )
}

// Una habitación: a lo lejos es una losa apagada con dos bloques; enfocada levanta las paredes y sus objetos.
export function Habitacion({ sala, nombre, estado, abierta, enfocada, rotulo, capa, onPiso, onElegir, children }: {
  sala: Sala; nombre: string; estado: Estado; abierta: boolean; enfocada: boolean; rotulo: boolean
  capa: RefObject<HTMLDivElement>
  onPiso: (x: number, z: number) => void; onElegir?: () => void; children?: ReactNode
}) {
  const ver = enfocada && abierta
  const { objetos, Personaje, Efecto } = CONTENIDO[sala.id]
  // abierta se ve con su color y su estado también desde la sala de gestión; cerrada, apagada
  const piso = useMemo(() => (abierta ? tono(sala.piso, estado) : sala.lejos), [abierta, sala, estado])
  return (
    <group position={sala.pos} scale={ESCALA_LEJOS}>
      <Plataforma piso={piso} lejos={!enfocada} onPiso={ver ? onPiso : undefined} onElegir={onElegir} />

      <Aparece escala={ver ? 1 : 0} soloY><Paredes sala={sala} estado={estado} /></Aparece>
      {sala.objetos.map((o, i) => (
        <Aparece key={i} escala={ver ? (o.escala[estado] ?? 0) : 0} pos={o.pos} rotY={o.rotY}>{objetos[o.id]()}</Aparece>
      ))}

      <Aparece escala={ver ? 1 : 0} pos={[PERSONAJE.pos[0], 0, PERSONAJE.pos[1]]}><Personaje estado={estado} /></Aparece>
      <Efecto estado={ver ? estado : 0} />

      <Aparece escala={abierta && !enfocada ? 1 : 0}>
        <mesh position={[-0.78, 0.62, 0.78]} material={GRIS}><boxGeometry args={[1.83, 1.25, 1.83]} /></mesh>
        <mesh position={[1.73, 1.15, -0.61]} material={GRIS}><boxGeometry args={[0.78, 2.3, 0.78]} /></mesh>
      </Aparece>
      <Aparece escala={abierta ? 0 : 1.2} rotY={Math.PI / 4}>{COMUNES.candado()}</Aparece>
      <Humo dimensiones={CAJA} nivel={abierta ? sala.humo[estado] : 0.7} />

      {rotulo && (
        <Html portal={capa} center position={[-M, 0.75, -M]} zIndexRange={[3, 0]} className="rotulo">
          {nombre}{abierta ? '' : ' · cerrada'}
        </Html>
      )}
      {children}
    </group>
  )
}
