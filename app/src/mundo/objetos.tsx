import type { ReactNode } from 'react'
import { Caja, Piramide } from './formas'
import { P } from './paleta'

// Pocos bloques por objeto, origen en el centro de la base. Colores solo de la paleta.
export const OBJETOS: Record<string, () => ReactNode> = {
  // sueño
  cama: () => <>
    <Caja s={[1.97, 0.46, 1.97]} c={P.cama} />
    <Caja p={[-0.42, 0.46, 0.52]} s={[0.63, 0.22, 0.63]} c={P.tela} />
  </>,
  manta: () => <Caja p={[0.36, 0.46, 0]} s={[1.2, 0.1, 1.98]} c={P.torso} />,
  mesita: () => <Caja s={[0.55, 0.62, 0.55]} c={P.madera} />,
  vela: () => <Caja s={[0.14, 0.43, 0.14]} c={P.vela} />,
  pantallaSuelta: () => <Caja s={[0.3, 0.05, 0.4]} c={P.acento} />,
  // fumar
  mesa: () => <>
    <Caja p={[0, 0.5, 0]} s={[1.5, 0.12, 1.1]} c={P.madera} />
    <Caja s={[1.1, 0.5, 0.7]} c={P.maderaOsc} />
  </>,
  sillon: () => <>
    <Caja s={[1, 0.42, 1.8]} c={P.torso} />
    <Caja p={[-0.38, 0.42, 0]} s={[0.24, 0.5, 1.8]} c={P.torso} />
  </>,
  ceniceroLleno: () => <>
    <Caja s={[0.4, 0.12, 0.4]} c={P.metal} />
    <Caja p={[-0.08, 0.12, 0.05]} s={[0.08, 0.14, 0.08]} c={P.tela} />
    <Caja p={[0.08, 0.12, -0.06]} s={[0.08, 0.18, 0.08]} c={P.torso} />
    <Caja p={[0.08, 0.12, 0.09]} s={[0.08, 0.12, 0.08]} c={P.tela} />
  </>,
  ceniceroVacio: () => <Caja s={[0.4, 0.12, 0.4]} c={P.metal} />,
  atados: () => <>
    <Caja s={[0.22, 0.3, 0.16]} c={P.maceta} />
    <Caja p={[0.3, 0, 0.12]} s={[0.22, 0.12, 0.3]} c={P.maceta} />
  </>,
  taza: () => <Caja s={[0.2, 0.24, 0.2]} c={P.acento} />,
  // pantalla
  escritorio: () => <>
    <Caja p={[0, 0.5, 0]} s={[1.1, 0.12, 1.9]} c={P.madera} />
    <Caja p={[0, 0, 0.75]} s={[0.9, 0.5, 0.2]} c={P.maderaOsc} />
    <Caja p={[0, 0, -0.75]} s={[0.9, 0.5, 0.2]} c={P.maderaOsc} />
  </>,
  celularPrendido: () => <>
    <Caja s={[0.6, 0.06, 0.95]} c={P.monitor} />
    <Caja p={[0, 0.06, 0]} s={[0.48, 0.02, 0.78]} c={P.acento} />
  </>,
  celularApagado: () => <Caja s={[0.34, 0.06, 0.55]} c={P.monitor} />,
  tele: () => <>
    <Caja s={[1.2, 0.35, 0.45]} c={P.maderaOsc} />
    <Caja p={[0, 0.35, 0]} s={[1.5, 1, 0.16]} c={P.monitor} />
    <Caja p={[0, 0.43, 0.08]} s={[1.34, 0.84, 0.02]} c={P.acento} />
  </>,
  libros: () => <>
    <Caja s={[0.45, 0.1, 0.6]} c={P.maceta} />
    <Caja p={[0.03, 0.1, 0]} s={[0.4, 0.1, 0.52]} c={P.torso} />
    <Caja p={[-0.02, 0.2, 0.02]} s={[0.36, 0.1, 0.46]} c={P.hoja} />
  </>,
  estante: () => <>
    <Caja s={[0.5, 1.7, 1.3]} c={P.maderaOsc} />
    <Caja p={[0.2, 0.2, 0]} s={[0.14, 0.5, 1.05]} c={P.tela} />
    <Caja p={[0.2, 0.95, 0]} s={[0.14, 0.5, 1.05]} c={P.torso} />
  </>,
  // todas
  planta: () => <>
    <Caja s={[0.36, 0.5, 0.36]} c={P.maceta} />
    <Piramide p={[0, 0.5, 0]} lado={0.62} alto={1.15} c={P.hoja} />
  </>,
  candado: () => <>
    <Caja s={[1.3, 1, 0.6]} c={P.torso} />
    <Caja p={[-0.42, 1, 0]} s={[0.2, 0.55, 0.24]} c={P.metal} />
    <Caja p={[0.42, 1, 0]} s={[0.2, 0.55, 0.24]} c={P.metal} />
    <Caja p={[0, 1.55, 0]} s={[1.04, 0.2, 0.24]} c={P.metal} />
    <Caja p={[0, 0.3, 0.3]} s={[0.2, 0.4, 0.02]} c={P.monitor} />
  </>,
  // gestión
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
