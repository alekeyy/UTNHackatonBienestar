import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { amortiguar } from '../../animacion'
import { Caja } from '../../formas'
import { P } from '../../paleta'
import type { Estado } from '../../tipos'

// Personaje de esta habitación (spec 16). Cambia de postura con el mood.
function Figura({ tunica, sentado }: { tunica: string; sentado?: boolean }) {
  const pierna = sentado ? 0.18 : 0.6
  return <>
    {[-0.09, 0.09].map((x) => <Caja key={x} p={[x, 0, 0]} s={[0.13, pierna, 0.13]} c={P.piernas} />)}
    <Caja p={[0, pierna - 0.04, 0]} s={[0.36, 0.7, 0.36]} c={tunica} />
    <Caja p={[0, pierna + 0.66, 0]} s={[0.25, 0.38, 0.25]} c={P.piel} />
    <Caja p={[0, pierna + 1.04, 0]} s={[0.29, 0.08, 0.29]} c={P.hoja} />
  </>
}

// Morfeo: desvelado en el piso, después de pie, después flotando.
export function Personaje({ estado }: { estado: Estado }) {
  const g = useRef<Group>(null)
  const altura = useRef(0)
  useFrame((s, dt) => {
    altura.current = amortiguar(altura.current, estado === 3 ? 0.35 : 0, dt)
    if (g.current) g.current.position.y = altura.current * (1 + 0.2 * Math.sin(s.clock.elapsedTime * 1.6))
  })
  const alto = estado === 1 ? 0.25 : estado === 2 ? 0.5 : 0.7
  const y = estado === 1 ? 0.25 : 0.65
  return (
    <group ref={g}>
      <Figura tunica={P.insomnio} sentado={estado === 1} />
      {[-1, 1].map((l) => <Caja key={l} p={[l * 0.38, y, -0.2]} s={[0.4, alto, 0.06]} c={P.tela} />)}
    </group>
  )
}
