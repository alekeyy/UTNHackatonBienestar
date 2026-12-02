import { useMemo, useRef } from 'react'
import { BackSide, DoubleSide, MeshBasicMaterial, MeshStandardMaterial } from 'three'
import type { AmbientLight, FogExp2, Group, PointLight } from 'three'
import type { ConfigHabitacion, Estado } from './tipos'
import { primitivas } from './Primitivas'
import { Humo } from './Humo'
import { useTransicion } from './useTransicion'

const Marco = ({ p, s }: { p: [number, number, number]; s: [number, number, number] }) => (
  <mesh position={p}>
    <boxGeometry args={s} />
    <meshStandardMaterial color="#e9e4da" flatShading />
  </mesh>
)

export function Habitacion({ config, estado, velocidad, brillo, ventana = true }: {
  config: ConfigHabitacion; estado: Estado; velocidad: number; brillo: number; ventana?: boolean
}) {
  const { ancho, alto, profundidad } = config.dimensiones
  const inicial = useRef(estado).current // estado con el que se monta: sin animación de entrada
  const a0 = config.ambiente[inicial]

  const mats = useMemo(() => {
    const m = (c: string) => new MeshStandardMaterial({ color: c, side: BackSide, flatShading: true })
    return {
      paredes: m(a0.paredes), techo: m(a0.paredes), piso: m(a0.piso),
      cielo: new MeshBasicMaterial({ color: a0.ventana.cielo, fog: false, side: DoubleSide }),
    }
  }, [a0])

  const ambiente = useRef<AmbientLight>(null)
  const principal = useRef<PointLight>(null)
  const niebla = useRef<FogExp2>(null)
  const sash = useRef<Group>(null)
  const props = useRef(new Map<string, Group>())

  useTransicion(config, estado, { ...mats, ambiente, principal, niebla, sash, props }, { velocidad, brillo })

  const zv = -profundidad / 2 // pared de la ventana
  const wy = 1.7

  return (
    <>
      <color attach="background" args={[a0.niebla.color]} />
      <fogExp2 ref={niebla} attach="fog" args={[a0.niebla.color, a0.niebla.densidad]} />
      <ambientLight ref={ambiente} color={a0.luzAmbiente.color} intensity={a0.luzAmbiente.intensidad * brillo} />
      <pointLight ref={principal} color={a0.luzPrincipal.color} intensity={a0.luzPrincipal.intensidad * brillo}
        position={a0.luzPrincipal.posicion} decay={1.2} castShadow
        shadow-mapSize={[1024, 1024]} shadow-bias={-0.002} shadow-normalBias={0.03} shadow-radius={4} />

      {/* caja: +x, -x, techo, piso, +z, -z */}
      <mesh position={[0, alto / 2, 0]} receiveShadow material={[mats.paredes, mats.paredes, mats.techo, mats.piso, mats.paredes, mats.paredes]}>
        <boxGeometry args={[ancho, alto, profundidad]} />
      </mesh>

      {/* ventana en la pared del fondo */}
      {ventana && <>
      <mesh position={[0, wy, zv + 0.02]} material={mats.cielo}>
        <planeGeometry args={[1.8, 1.2]} />
      </mesh>
      <Marco p={[0, wy + 0.62, zv + 0.05]} s={[1.95, 0.08, 0.1]} />
      <Marco p={[0, wy - 0.62, zv + 0.05]} s={[1.95, 0.08, 0.1]} />
      <Marco p={[-0.94, wy, zv + 0.05]} s={[0.08, 1.3, 0.1]} />
      <Marco p={[0.94, wy, zv + 0.05]} s={[0.08, 1.3, 0.1]} />
      <Marco p={[0, wy, zv + 0.05]} s={[1.8, 0.05, 0.08]} />
      {/* hoja inferior: sube al abrir */}
      <group ref={sash} position={[0, a0.ventana.apertura * 0.55, zv + 0.09]}>
        <mesh position={[0, wy - 0.3, 0]}>
          <planeGeometry args={[1.8, 0.55]} />
          <meshStandardMaterial color="#cfe3ee" transparent opacity={0.35} />
        </mesh>
        <Marco p={[0, wy - 0.03, 0.01]} s={[1.85, 0.05, 0.05]} />
      </group>
      </>}

      {config.humo && <Humo dimensiones={config.dimensiones} nivel={config.humo[estado]} />}

      {config.props.map((p) => {
        // shortcut: solo primitivas; GLB con useGLTF cuando haya modelos
        const dibujar = primitivas[p.modelo.replace('primitiva:', '')]
        if (!dibujar) return null
        const s0 = p.estados.includes(inicial) ? (p.escala ?? 1) : 0.0001
        return (
          <group key={p.id} position={p.posicion} rotation={p.rotacion} scale={s0} visible={s0 > 0.01}
            ref={(g) => { if (g) props.current.set(p.id, g); else props.current.delete(p.id) }}>
            {dibujar()}
          </group>
        )
      })}
    </>
  )
}
