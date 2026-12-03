import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { Caja, Piramide } from '../../formas'
import { P } from '../../paleta'

// El despertador de la mala noche: grande y con la alarma parpadeando.
function Despertador({ sonando }: { sonando?: boolean }) {
  const alarma = useRef<Group>(null)
  useFrame((s) => { if (alarma.current) alarma.current.visible = !sonando || Math.sin(s.clock.elapsedTime * 9) > 0 })
  const k = sonando ? 1.5 : 1
  return (
    <group scale={k}>
      {[-0.14, 0.14].map((x) => <Caja key={x} p={[x, 0, 0]} s={[0.08, 0.08, 0.12]} c={P.metal} />)}
      <Caja p={[0, 0.08, 0]} s={[0.46, 0.4, 0.2]} c={sonando ? P.torso : P.metal} />
      <Caja p={[0, 0.14, 0.1]} s={[0.34, 0.28, 0.02]} c={P.tela} />
      <Caja p={[0, 0.27, 0.12]} s={[0.04, 0.13, 0.01]} c={P.monitor} />
      <Caja p={[0.05, 0.26, 0.12]} s={[0.1, 0.03, 0.01]} c={P.monitor} />
      <group ref={alarma}>
        {[-0.15, 0.15].map((x) => <Caja key={x} p={[x, 0.48, 0]} s={[0.13, 0.11, 0.13]} c={sonando ? P.vela : P.maderaOsc} />)}
      </group>
    </group>
  )
}

// Ventana en la pared del fondo. El origen es su borde de abajo.
function Ventana({ cielo, children }: { cielo: string; children?: ReactNode }) {
  return <>
    <Caja s={[1.7, 1.25, 0.04]} c={P.maderaOsc} />
    <Caja p={[0, 0.1, 0.03]} s={[1.5, 1.05, 0.02]} c={cielo} />
    {children}
    <Caja p={[0, 0.1, 0.07]} s={[0.07, 1.05, 0.02]} c={P.maderaOsc} />
  </>
}

const ESTRELLAS = [[-0.55, 0.85], [-0.25, 0.55], [0.25, 0.95], [0.5, 0.65], [0.62, 0.3], [-0.5, 0.3]]

// Objetos solo de esta habitación: aunque otra tenga uno igual, se repite a propósito para poder cambiarlo sin romper nada. Origen en el centro de la base.
export const SUENO: Record<string, () => ReactNode> = {
  cama: () => <>
    <Caja s={[1.97, 0.46, 1.97]} c={P.cama} />
    <Caja p={[-0.42, 0.46, 0.52]} s={[0.63, 0.22, 0.63]} c={P.tela} />
  </>,
  manta: () => <Caja p={[0.36, 0.46, 0]} s={[1.2, 0.1, 1.98]} c={P.torso} />,
  pantallaSuelta: () => <Caja s={[0.3, 0.05, 0.4]} c={P.acento} />,
  libros: () => <>
    <Caja s={[0.45, 0.1, 0.6]} c={P.maceta} />
    <Caja p={[0.03, 0.1, 0]} s={[0.4, 0.1, 0.52]} c={P.torso} />
    <Caja p={[-0.02, 0.2, 0.02]} s={[0.36, 0.1, 0.46]} c={P.hoja} />
  </>,
  planta: () => <>
    <Caja s={[0.36, 0.5, 0.36]} c={P.maceta} />
    <Piramide p={[0, 0.5, 0]} lado={0.62} alto={1.15} c={P.hoja} />
  </>,
  despertadorSonando: () => <Despertador sonando />,
  despertador: () => <Despertador />,
  ventanaNoche: () => <Ventana cielo={P.monitor} />,
  ventanaEstrellas: () => <Ventana cielo={P.monitor}>
    {ESTRELLAS.map(([x, y]) => <Caja key={x} p={[x, y, 0.05]} s={[0.06, 0.06, 0.01]} c={P.vela} />)}
  </Ventana>,
  ventanaAmanecer: () => <Ventana cielo={P.torso}>
    <Caja p={[0.38, 0.1, 0.05]} s={[0.4, 0.4, 0.01]} c={P.vela} />
  </Ventana>,
}
