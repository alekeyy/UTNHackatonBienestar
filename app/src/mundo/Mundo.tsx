import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { Html, KeyboardControls } from '@react-three/drei'
import type { Habito, HabitoId } from '../datos/useHabitos'
import { Camara } from './Camara'
import { Habitacion } from './Habitacion'
import { COMUNES } from './comunes'
import { P } from './paleta'
import { puedeElegirHabitacion } from './movimiento'
import type { Cercania } from './movimiento'
import { Persona } from './Persona'
import type { Destino } from './Persona'
import { Plataforma } from './Plataforma'
import { COMPUTADORA, SALAS, ZONAS, interactivo, obstaculos } from './salas'
import type { Estado, Lugar } from './salas'

const TECLAS = [
  { name: 'arriba', keys: ['KeyW', 'ArrowUp'] },
  { name: 'abajo', keys: ['KeyS', 'ArrowDown'] },
  { name: 'izquierda', keys: ['KeyA', 'ArrowLeft'] },
  { name: 'derecha', keys: ['KeyD', 'ArrowRight'] },
]

export type VistaSala = { estado: Estado; abierta: boolean }

// El mundo entero en un solo Canvas, sin tone mapping para respetar la paleta. Una sola luz para todos los objetos:
// ambiente + direccional ajustadas para que cada bloque muestre las tres caras de la maqueta.
export function Mundo({ lugar, foco, salas, habitos, bloqueado, cerca, onCerca, onUsar, onElegir, pildora, cita }: {
  lugar: Lugar; foco: Lugar; salas: Record<HabitoId, VistaSala>; habitos: Record<HabitoId, Habito>
  bloqueado: boolean; cerca: boolean; onCerca: (c: boolean) => void; onUsar: () => void; onElegir: (id: HabitoId) => void
  pildora: string; cita: ReactNode
}) {
  const destino = useRef<Destino | null>(null)
  // capa propia para rótulos y carteles: en el contenedor del Canvas, drei pierde nodos al conectar los eventos
  const capa = useRef<HTMLDivElement>(null!)
  const objeto = interactivo(lugar)
  const [sobre, setSobre] = useState<HabitoId | null>(null) // habitación con el mouse encima (spec 27)
  const [zonaCerca, setZonaCerca] = useState<Cercania<HabitoId> | null>(null) // habitación a la que la persona se acerca
  const elegible = (id: HabitoId) => puedeElegirHabitacion({ abierta: salas[id].abierta, lugar, bloqueado })
  // llegar al punto de entrada viaja, si la habitación se puede elegir; acercarse solo resalta
  const alZona = (z: Cercania<HabitoId> | null) => { setZonaCerca(z); if (z?.llego && elegible(z.id)) onElegir(z.id) }
  const ir = (x: number, z: number) => { destino.current = { x, z, usar: false } }
  const usar = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!bloqueado) destino.current = { x: objeto.punto[0], z: objeto.punto[1], usar: true }
  }
  const cursor = (c: string) => () => { document.body.style.cursor = c }
  const estado = lugar === 'gestion' ? 1 : salas[lugar].estado

  const presente = (
    <>
      <Persona key={lugar} inicio={lugar === 'gestion' ? [0.2, 0.9] : [1.2, 1.3]} obstaculos={obstaculos(lugar, estado)} objeto={objeto}
        bloqueado={bloqueado} destinoRef={destino} onCerca={onCerca} onUsar={onUsar}
        zonas={lugar === 'gestion' ? ZONAS : []} onZona={alZona} />
      {/* zona de clic del objeto, más generosa que su dibujo */}
      <mesh position={[objeto.pos[0], 0.8, objeto.pos[1]]} onClick={usar} onPointerOver={cursor('pointer')} onPointerOut={cursor('')}>
        <boxGeometry args={lugar === 'gestion' ? [1.7, 1.6, 1.7] : [0.8, 1.7, 0.8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {cerca && !bloqueado && (
        <Html portal={capa} center position={[objeto.pos[0], objeto.alto, objeto.pos[1]]} zIndexRange={[5, 4]}>
          <button className="pildora" onClick={onUsar}><kbd>E</kbd> · {pildora}</button>
        </Html>
      )}
      {cita && <Html portal={capa} position={[objeto.pos[0], 2.1, objeto.pos[1]]} zIndexRange={[6, 5]}>{cita}</Html>}
    </>
  )

  return (
    <KeyboardControls map={TECLAS}>
      <Canvas flat dpr={[1, 2]} style={{ position: 'absolute', inset: 0 }}>
        <color attach="background" args={[P.fondo]} />
        <ambientLight intensity={0.285 * Math.PI} />
        <directionalLight intensity={0.82 * Math.PI} position={[4.4, 7, 2.4]} />
        <Camara foco={foco} />

        <group visible={foco === 'gestion' || lugar === 'gestion'}>
          <Plataforma piso={P.pisoGestion} onPiso={lugar === 'gestion' && !bloqueado ? ir : undefined} />
          <group position={[COMPUTADORA.pos[0], 0, COMPUTADORA.pos[1]]}>{COMUNES.computadora()}</group>
        </group>
        {lugar === 'gestion' && presente}

        {SALAS.map((s) => (
          <Habitacion key={s.id} sala={s} nombre={habitos[s.id].nombre} estado={salas[s.id].estado} abierta={salas[s.id].abierta}
            enfocada={foco === s.id} resaltada={elegible(s.id) && (zonaCerca?.id === s.id || sobre === s.id)}
            capa={capa} rotulo={foco === 'gestion' && lugar === 'gestion'} onPiso={ir} onSobre={setSobre}
            onElegir={elegible(s.id) ? () => onElegir(s.id) : undefined}>
            {lugar === s.id && presente}
          </Habitacion>
        ))}
      </Canvas>
      <div ref={capa} className="capa" />
    </KeyboardControls>
  )
}
