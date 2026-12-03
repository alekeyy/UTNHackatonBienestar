import type { ReactNode } from 'react'
import { Caja, Piramide } from '../../formas'
import { P } from '../../paleta'

// Objetos solo de esta habitación: aunque otra tenga uno igual, se repite a propósito para poder cambiarlo sin romper nada. Origen en el centro de la base.
export const CELULAR: Record<string, () => ReactNode> = {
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
  mesita: () => <Caja s={[0.55, 0.62, 0.55]} c={P.madera} />,
  taza: () => <Caja s={[0.2, 0.24, 0.2]} c={P.acento} />,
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
  planta: () => <>
    <Caja s={[0.36, 0.5, 0.36]} c={P.maceta} />
    <Piramide p={[0, 0.5, 0]} lado={0.62} alto={1.15} c={P.hoja} />
  </>,
}
