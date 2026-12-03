import { useEffect, useMemo, useRef } from 'react'
import type { Dispatch, ReactNode, RefObject, SetStateAction } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { Color, MeshBasicMaterial } from 'three'
import type { Group } from 'three'
import type { HabitoId } from '../datos/useHabitos'
import { Humo } from './Humo'
import { COMUNES } from './comunes'
import { CONTENIDO } from './habitaciones'
import { LADO } from './movimiento'
import { P } from './paleta'
import { amortiguar, useColor } from './animacion'
import { Aparece, Plataforma } from './Plataforma'
import { ESCALA_LEJOS, PERSONAJE, salidaDe } from './salas'
import type { Estado, Sala } from './salas'

const PARED = 2.87
const M = LADO / 2
const CAJA = { ancho: LADO, alto: PARED, profundidad: LADO }
const SUBIDA = 0.35 // m locales que sube una habitación resaltada (spec 27)
const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Estado 1 oscuro y apagado, estado 3 claro y vivo, mismo matiz: se distinguen también en escala de grises.
const tono = (hex: string, e: Estado) => {
  const c = new Color(hex)
  if (e === 1) c.offsetHSL(0, -0.05, -0.07)
  if (e === 3) c.offsetHSL(0, 0.04, 0.07)
  return `#${c.getHexString()}`
}

const aclarar = (hex: string) => `#${new Color(hex).offsetHSL(0, 0, 0.12).getHexString()}`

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

// Zona de clic en la posición de reposo: no sube con la losa, así el mouse no pierde la habitación al resaltarse.
function ZonaEntrada({ id, onElegir, setSobre }: {
  id: HabitoId; onElegir: () => void; setSobre: Dispatch<SetStateAction<HabitoId | null>>
}) {
  useEffect(() => () => { setSobre((s) => (s === id ? null : s)); document.body.style.cursor = '' }, [id, setSobre])
  return (
    <mesh position={[0, -0.445, 0]}
      onClick={(e) => { if (e.delta > 6) return; e.stopPropagation(); onElegir() }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setSobre(id) }}
      onPointerOut={() => { document.body.style.cursor = ''; setSobre((s) => (s === id ? null : s)) }}>
      <boxGeometry args={[LADO, 0.89, LADO]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

// Baldosa de la esquina de salida: lleva a la sala de gestión. Se enciende y sube al acercarse.
const BALDOSA = 1 // m
const [bd, bi] = [P.losaDer, P.losaIzq].map((color) => new MeshBasicMaterial({ color }))
function Baldosa({ id, resaltada }: { id: HabitoId; resaltada: boolean }) {
  const { x, z } = salidaDe(id)
  const arriba = useColor(resaltada ? P.tela : P.acento)
  const g = useRef<Group>(null)
  const alto = useRef(0.05)
  useFrame((_, dt) => {
    alto.current = amortiguar(alto.current, resaltada && !quieto ? 0.18 : 0.05, dt)
    g.current?.scale.setY(alto.current)
  })
  return (
    <group ref={g} position={[Math.sign(x) * (M - BALDOSA / 2), 0, Math.sign(z) * (M - BALDOSA / 2)]}>
      <mesh position={[0, 0.5, 0]} material={[bd, bd, arriba, bi, bi, bi]}><boxGeometry args={[BALDOSA, 1, BALDOSA]} /></mesh>
    </group>
  )
}

// Una habitación: a lo lejos es una losa apagada con dos bloques; enfocada levanta las paredes y sus objetos.
// Spec 27: resaltada (cerca o con el mouse encima) cambia de color y sube; onElegir solo existe si se puede elegir.
export function Habitacion({ sala, nombre, estado, abierta, enfocada, resaltada, salidaResaltada, rotulo, capa, onPiso, onElegir, onSobre, children }: {
  sala: Sala; nombre: string; estado: Estado; abierta: boolean; enfocada: boolean; resaltada: boolean; salidaResaltada: boolean; rotulo: boolean
  capa: RefObject<HTMLDivElement>
  onPiso: (x: number, z: number) => void; onElegir?: () => void; onSobre: Dispatch<SetStateAction<HabitoId | null>>; children?: ReactNode
}) {
  const ver = enfocada && abierta
  const { objetos, Personaje, Efecto } = CONTENIDO[sala.id]
  // abierta se ve con su color y su estado también desde la sala de gestión; cerrada, apagada
  const piso = useMemo(() => {
    if (!abierta) return sala.lejos
    return resaltada ? aclarar(tono(sala.piso, estado)) : tono(sala.piso, estado)
  }, [abierta, resaltada, sala, estado])
  const subir = useRef<Group>(null)
  const altura = useRef(0)
  useFrame((_, dt) => {
    altura.current = amortiguar(altura.current, resaltada && !quieto ? SUBIDA : 0, dt)
    subir.current?.position.setY(altura.current)
  })
  return (
    <group position={sala.pos} scale={ESCALA_LEJOS}>
      <group ref={subir}>
        <Plataforma piso={piso} lejos={!enfocada} resaltada={resaltada} onPiso={ver ? onPiso : undefined} />
        <Aparece escala={abierta && !enfocada ? 1 : 0}>
          <mesh position={[-0.78, 0.62, 0.78]} material={GRIS}><boxGeometry args={[1.83, 1.25, 1.83]} /></mesh>
          <mesh position={[1.73, 1.15, -0.61]} material={GRIS}><boxGeometry args={[0.78, 2.3, 0.78]} /></mesh>
        </Aparece>
      </group>
      {onElegir && <ZonaEntrada id={sala.id} onElegir={onElegir} setSobre={onSobre} />}

      <Aparece escala={ver ? 1 : 0} soloY><Paredes sala={sala} estado={estado} /></Aparece>
      {sala.objetos.map((o, i) => (
        <Aparece key={i} escala={ver ? (o.escala[estado] ?? 0) : 0} pos={o.pos} rotY={o.rotY}>{objetos[o.id]()}</Aparece>
      ))}

      <Aparece escala={ver ? 1 : 0} pos={[PERSONAJE.pos[0], 0, PERSONAJE.pos[1]]}><Personaje estado={estado} /></Aparece>
      <Aparece escala={ver ? 1 : 0}><Baldosa id={sala.id} resaltada={salidaResaltada} /></Aparece>
      <Efecto estado={ver ? estado : 0} />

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
