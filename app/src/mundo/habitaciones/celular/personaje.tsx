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

// Narciso: pegado a su espejo, después lo deja a un costado, después lo suelta.
export function Personaje({ estado }: { estado: Estado }) {
  const lado = estado === 1 ? 0.42 : estado === 2 ? 0.6 : 0.65
  const tam = estado === 3 ? 0.25 : 0.5
  return <>
    <Figura tunica={P.acento} sentado={estado === 1} />
    <group position={[-lado, 0, estado === 1 ? 0.1 : -0.25]}>
      <Caja s={[0.16, tam * 1.5, tam]} c={P.maderaOsc} />
      <Caja p={[0.09, 0.08, 0]} s={[0.02, tam * 1.5 - 0.16, tam - 0.12]} c={estado === 3 ? P.metal : P.acento} />
    </group>
  </>
}
