import { Caja } from '../../formas'
import { P } from '../../paleta'
import type { Estado } from '../../tipos'

// Personaje de esta habitación (spec 16). Cambia de postura con el mood.
// Fénix: gris y agachado, después de pie, después con las alas abiertas.
export function Personaje({ estado }: { estado: Estado }) {
  const cuerpo = estado === 1 ? P.humo : P.torso
  const pico = estado === 1 ? P.metal : P.vela
  const ala = estado === 3 ? 0.5 : 0.1
  const y = estado === 1 ? 0.05 : 0.3
  return <>
    {estado > 1 && [-0.1, 0.1].map((x) => <Caja key={x} p={[x, 0, 0]} s={[0.08, 0.3, 0.08]} c={P.maceta} />)}
    <Caja p={[0, y, 0]} s={[0.42, 0.45, 0.42]} c={cuerpo} />
    <Caja p={[0, y + 0.45, 0.08]} s={[0.26, 0.28, 0.26]} c={cuerpo} />
    <Caja p={[0, y + 0.52, 0.27]} s={[0.1, 0.08, 0.14]} c={pico} />
    <Caja p={[0, y + 0.73, 0.08]} s={[0.08, estado === 3 ? 0.28 : 0.1, 0.08]} c={pico} />
    {[-1, 1].map((l) => <group key={l}>
      <Caja p={[l * (0.21 + ala / 2), y + (estado === 3 ? 0.3 : 0.05), -0.04]} s={[ala, 0.3, 0.3]} c={P.maceta} />
      {estado === 3 && <Caja p={[l * 0.82, y + 0.45, -0.04]} s={[0.2, 0.3, 0.2]} c={P.vela} />}
    </group>)}
    <Caja p={[0, y, -0.3]} s={[0.2, 0.14, estado === 3 ? 0.5 : 0.2]} c={P.maceta} />
  </>
}
