import type { ReactNode } from 'react'
import { Caja, Piramide } from '../../formas'
import { P } from '../../paleta'

// Objetos solo de esta habitación: aunque otra tenga uno igual, se repite a propósito para poder cambiarlo sin romper nada. Origen en el centro de la base.
export const FUMAR: Record<string, () => ReactNode> = {
  sillon: () => <>
    <Caja s={[1, 0.42, 1.8]} c={P.torso} />
    <Caja p={[-0.38, 0.42, 0]} s={[0.24, 0.5, 1.8]} c={P.torso} />
  </>,
  mesa: () => <>
    <Caja p={[0, 0.5, 0]} s={[1.5, 0.12, 1.1]} c={P.madera} />
    <Caja s={[1.1, 0.5, 0.7]} c={P.maderaOsc} />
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
  libros: () => <>
    <Caja s={[0.45, 0.1, 0.6]} c={P.maceta} />
    <Caja p={[0.03, 0.1, 0]} s={[0.4, 0.1, 0.52]} c={P.torso} />
    <Caja p={[-0.02, 0.2, 0.02]} s={[0.36, 0.1, 0.46]} c={P.hoja} />
  </>,
  planta: () => <>
    <Caja s={[0.36, 0.5, 0.36]} c={P.maceta} />
    <Piramide p={[0, 0.5, 0]} lado={0.62} alto={1.15} c={P.hoja} />
  </>,
}
