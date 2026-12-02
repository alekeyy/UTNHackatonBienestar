import { Caja, Cil } from '../../habitacion/formas'
import { P } from '../../habitacion/paleta'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

const EDREDON = [P.rojo, P.teal, P.verde]
const H = Math.PI / 2

// Cama sobre tarimas (como la referencia): base oscura, colchón crema, banda durazno en la cabecera, edredón que cuelga a los lados.
// 1.6 × 2.1 m, cabecera en -z.
export const cama: DefinicionObjeto = {
  id: 'cama', nombre: 'Cama',
  slots: [slot(-1.4, 0, 0.8, H), slot(-1.4, 0, -1.3, H)],
  dibujar: (v) => {
    const edredon = EDREDON[v % EDREDON.length]
    return (
      <>
        <Caja p={[0, 0.07, 0]} s={[1.5, 0.14, 2.0]} c={P.maderaMuyOscura} />
        <Caja p={[0, 0.2, 0]} s={[1.72, 0.12, 2.2]} c={P.marcoCama} r={0.03} />
        <Caja p={[0, 0.33, -0.02]} s={[1.6, 0.14, 2.08]} c={P.blanco} r={0.04} />
        <Caja p={[0, 0.44, -0.55]} s={[1.62, 0.1, 0.5]} c={P.durazno} r={0.04} />
        <Caja p={[0, 0.455, 0.33]} s={[1.68, 0.14, 1.4]} c={edredon} r={0.05} />
        <Caja p={[-0.84, 0.34, 0.33]} s={[0.04, 0.3, 1.38]} c={edredon} r={0.02} />
        <Caja p={[0.84, 0.34, 0.33]} s={[0.04, 0.3, 1.38]} c={edredon} r={0.02} />
        <Caja p={[-0.39, 0.54, -0.8]} s={[0.66, 0.13, 0.38]} c={P.salmon} r={0.06} rot={[0.12, 0.05, 0]} />
        <Caja p={[0.39, 0.54, -0.8]} s={[0.66, 0.13, 0.38]} c={P.salmon} r={0.06} rot={[0.12, -0.05, 0]} />
      </>
    )
  },
}

export const mesita: DefinicionObjeto = {
  id: 'mesita', nombre: 'Mesita',
  slots: [slot(-2.25, 0, -0.35, H), slot(-2.25, 0, 1.95, H)],
  dibujar: () => (
    <>
      <Caja p={[0, 0.24, 0]} s={[0.45, 0.48, 0.4]} c={P.azul} r={0.025} />
      <Caja p={[0, 0.5, 0.01]} s={[0.5, 0.04, 0.44]} c={P.teal} r={0.015} />
      <Caja p={[0, 0.34, 0.203]} s={[0.37, 0.15, 0.012]} c={P.maderaMuyOscura} r={0.005} />
      <Cil p={[0, 0.34, 0.225]} r={0.018} h={0.03} c={P.amarillo} rot={[H, 0, 0]} />
      <Caja p={[0, 0.15, 0.203]} s={[0.37, 0.15, 0.012]} c={P.maderaMuyOscura} r={0.005} />
      <Cil p={[0, 0.15, 0.225]} r={0.018} h={0.03} c={P.amarillo} rot={[H, 0, 0]} />
    </>
  ),
}
