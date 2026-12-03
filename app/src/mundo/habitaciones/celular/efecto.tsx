import { Caja } from '../../formas'
import { P } from '../../paleta'
import { Particulas, azar } from '../../particulas'
import type { Estado } from '../../tipos'

// `estado` 0 = habitación a lo lejos o cerrada: sin efecto.
export function Efecto({ estado }: { estado: Estado | 0 }) {
  const v = estado === 1 ? 1 : 0.3
  return <>
    <Particulas n={18} cuantas={estado === 1 ? 18 : estado === 2 ? 4 : 0} mover={(g, i, t) => {
      g.position.set(-2.4 + azar(i + 3) * 4.8, 0.9 + azar(i + 7) * 1.6 + Math.abs(Math.sin(t * v * 3 + i)) * 0.3, -2.4 + azar(i + 11) * 4.8)
      return Math.sin(((t * v * 0.35 + azar(i)) % 1) * Math.PI)
    }}>
      {(i) => <Caja s={[0.24, 0.24, 0.24]} c={i % 3 ? P.acento : P.torso} />}
    </Particulas>
    <Particulas n={9} cuantas={estado === 3 ? 9 : 0} mover={(g, i, t) => {
      g.position.set(-2.4 + azar(i + 2) * 4.8 + Math.sin(t + i) * 0.3, 2.8 * (1 - ((t * 0.12 + azar(i)) % 1)), -2.4 + azar(i + 5) * 4.8)
      return 1
    }}>
      {() => <Caja s={[0.26, 0.04, 0.16]} c={P.hoja} />}
    </Particulas>
  </>
}
