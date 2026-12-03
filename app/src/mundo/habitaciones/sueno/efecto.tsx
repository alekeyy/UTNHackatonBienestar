import { Caja } from '../../formas'
import { P } from '../../paleta'
import { Particulas, azar } from '../../particulas'
import type { Estado } from '../../tipos'

// `estado` 0 = habitación a lo lejos o cerrada: sin efecto.
const CAMA = [-1.37, 0.52] as const

export function Efecto({ estado }: { estado: Estado | 0 }) {
  const v = estado === 1 ? 3 : 0.8
  return <>
    <Particulas n={12} cuantas={estado === 1 ? 12 : estado === 2 ? 3 : 0} mover={(g, i, t) => {
      const a = t * v * (0.7 + azar(i) * 0.6) + (i * Math.PI) / 6
      const r = 0.8 + azar(i + 4) * 0.7
      g.position.set(CAMA[0] + Math.cos(a) * r, 0.9 + azar(i + 8) * 1.1 + Math.sin(a * 2) * 0.15, CAMA[1] + Math.sin(a) * r)
      return 1
    }}>
      {() => <Caja s={[0.17, 0.17, 0.17]} c={P.insomnio} />}
    </Particulas>
    <Particulas n={3} cuantas={estado === 3 ? 3 : 0} mover={(g, i, t) => {
      const p = (t * 0.22 + i / 3) % 1
      g.position.set(CAMA[0] - 0.4 + p * 0.5, 0.8 + p * 2, CAMA[1] - p * 0.5)
      return Math.sin(p * Math.PI) * (0.6 + p)
    }}>
      {() => (
        <group rotation={[0, Math.PI / 4, 0]}>
          <Caja p={[0, 0.34, 0]} s={[0.4, 0.07, 0.07]} c={P.texto} />
          <group position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}><Caja p={[0, -0.22, 0]} s={[0.07, 0.44, 0.07]} c={P.texto} /></group>
          <Caja s={[0.4, 0.07, 0.07]} c={P.texto} />
        </group>
      )}
    </Particulas>
  </>
}
