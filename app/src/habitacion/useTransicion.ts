import { useFrame } from '@react-three/fiber'
import { Color, MathUtils, Vector3 } from 'three'
import type { AmbientLight, FogExp2, Group, MeshBasicMaterial, MeshStandardMaterial, PointLight } from 'three'
import type { ConfigHabitacion, Estado } from './tipos'

export interface RefsTransicion {
  paredes: MeshStandardMaterial
  piso: MeshStandardMaterial
  techo: MeshStandardMaterial
  cielo: MeshBasicMaterial
  ambiente: { current: AmbientLight | null }
  principal: { current: PointLight | null }
  niebla: { current: FogExp2 | null }
  sash: { current: Group | null }
  props: { current: Map<string, Group> }
}

const tmp = new Color()
const tmpV = new Vector3()

// Todo se interpola con amortiguación exponencial (easing de salida): sin saltos al cambiar de estado.
export function useTransicion(
  config: ConfigHabitacion, estado: Estado, r: RefsTransicion,
  { velocidad, brillo }: { velocidad: number; brillo: number },
) {
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const k = 1 - Math.exp(-velocidad * dt)
    const a = config.ambiente[estado]

    r.paredes.color.lerp(tmp.set(a.paredes), k)
    r.techo.color.lerp(tmp.set(a.paredes), k)
    r.piso.color.lerp(tmp.set(a.piso), k)
    r.cielo.color.lerp(tmp.set(a.ventana.cielo), k)

    const amb = r.ambiente.current
    if (amb) {
      amb.color.lerp(tmp.set(a.luzAmbiente.color), k)
      amb.intensity = MathUtils.damp(amb.intensity, a.luzAmbiente.intensidad * brillo, velocidad, dt)
    }
    const luz = r.principal.current
    if (luz) {
      luz.color.lerp(tmp.set(a.luzPrincipal.color), k)
      luz.intensity = MathUtils.damp(luz.intensity, a.luzPrincipal.intensidad * brillo, velocidad, dt)
      luz.position.lerp(tmpV.set(...a.luzPrincipal.posicion), k)
    }
    const n = r.niebla.current
    if (n) {
      n.color.lerp(tmp.set(a.niebla.color), k)
      n.density = MathUtils.damp(n.density, a.niebla.densidad, velocidad, dt)
    }
    if (r.sash.current) {
      r.sash.current.position.y = MathUtils.damp(r.sash.current.position.y, a.ventana.apertura * 0.55, velocidad, dt)
    }

    for (const p of config.props) {
      const g = r.props.current.get(p.id)
      if (!g) continue
      const objetivo = p.estados.includes(estado) ? (p.escala ?? 1) : 0
      const s = MathUtils.damp(g.scale.x, objetivo, velocidad * 1.2, dt)
      g.scale.setScalar(Math.max(s, 0.0001))
      g.visible = s > 0.01
    }
  })
}
