import type { ReactNode } from 'react'
import { Caja } from './formas'
import { P } from './paleta'

// Lo que no es de ninguna habitación: el candado y la computadora de la sala de gestión.
export const COMUNES: Record<string, () => ReactNode> = {
  candado: () => <>
    <Caja s={[1.3, 1, 0.6]} c={P.torso} />
    <Caja p={[-0.42, 1, 0]} s={[0.2, 0.55, 0.24]} c={P.metal} />
    <Caja p={[0.42, 1, 0]} s={[0.2, 0.55, 0.24]} c={P.metal} />
    <Caja p={[0, 1.55, 0]} s={[1.04, 0.2, 0.24]} c={P.metal} />
    <Caja p={[0, 0.3, 0.3]} s={[0.2, 0.4, 0.02]} c={P.monitor} />
  </>,
  computadora: () => <>
    <Caja s={[1.67, 0.27, 1.67]} c={P.madera} />
    <Caja p={[0, 0.27, 0]} s={[0.66, 0.1, 0.66]} c={P.monitor} />
    <Caja p={[0, 0.37, 0]} s={[1.02, 0.86, 1.02]} c={P.monitor} />
    <mesh position={[0, 0.8, 0.515]}>
      <planeGeometry args={[0.86, 0.66]} />
      <meshBasicMaterial color={P.acento} />
    </mesh>
  </>,
}
