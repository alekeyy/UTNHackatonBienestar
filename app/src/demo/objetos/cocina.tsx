import { Caja, Cil } from '../../habitacion/formas'
import { P } from '../../habitacion/paleta'
import { slot } from './tipos'
import type { DefinicionObjeto } from './tipos'

const D = Math.PI / 2 // (rot de cajas de adorno)

// Heladera retro menta de dos puertas con manijas y imanes.
export const heladera: DefinicionObjeto = {
  id: 'heladera', nombre: 'Heladera',
  partes: [slot(-2.1, 0, -2.15)], // pared derecha de la vista isométrica (-z): heladera en la esquina
  dibujar: () => (
    <>
      <Caja p={[0, 0.9, 0]} s={[0.7, 1.8, 0.7]} c={P.menta} r={0.07} />
      <Caja p={[0, 1.18, 0.347]} s={[0.66, 0.025, 0.012]} c={P.mentaOsc} r={0.005} />
      <Caja p={[0.24, 1.45, 0.375]} s={[0.035, 0.28, 0.035]} c={P.gris} r={0.015} />
      <Caja p={[0.24, 0.98, 0.375]} s={[0.035, 0.2, 0.035]} c={P.gris} r={0.015} />
      <Caja p={[-0.12, 1.55, 0.36]} s={[0.07, 0.07, 0.02]} c={P.azul} r={0.008} />
      <Caja p={[-0.02, 1.5, 0.36]} s={[0.06, 0.06, 0.02]} c={P.hoja} r={0.008} />
      <Caja p={[-0.2, 1.42, 0.36]} s={[0.05, 0.08, 0.02]} c={P.gris} r={0.008} />
      <Caja p={[0, 0.02, 0]} s={[0.62, 0.04, 0.62]} c={P.mentaOsc} />
    </>
  ),
}

// Mueble crema con cajones, mesada lima con pileta y hornallas con sartén, alacena de terracota y campana.
export const cocina: DefinicionObjeto = {
  id: 'cocina', nombre: 'Cocina',
  partes: [slot(-0.9, 0, -2.2)], // pegada a la heladera
  dibujar: () => (
    <>
      <Caja p={[0, 0.43, 0]} s={[1.6, 0.86, 0.6]} c={P.crema} r={0.015} />
      {[0.72, 0.52, 0.32].map((y) => <Caja key={y} p={[-0.4, y, 0.302]} s={[0.76, 0.012, 0.008]} c={P.cremaOsc} r={0.003} />)}
      {[0.72, 0.52, 0.32].map((y) => <Caja key={`m${y}`} p={[-0.4, y + 0.08, 0.31]} s={[0.12, 0.018, 0.02]} c={P.gris} r={0.008} />)}
      <Caja p={[0.4, 0.43, 0.302]} s={[0.012, 0.8, 0.008]} c={P.cremaOsc} r={0.003} />
      <Caja p={[0, 0.88, 0]} s={[1.64, 0.045, 0.64]} c={P.lima} r={0.018} />
      {/* pileta + canilla */}
      <Caja p={[-0.5, 0.906, 0.02]} s={[0.42, 0.012, 0.34]} c={P.grisOsc} r={0.005} />
      <Cil p={[-0.5, 1.0, -0.2]} r={0.012} h={0.2} c={P.gris} seg={6} />
      <Caja p={[-0.5, 1.1, -0.12]} s={[0.025, 0.025, 0.2]} c={P.gris} r={0.01} />
      {/* hornallas + sartén */}
      {[[0.34, -0.12], [0.34, 0.12], [0.6, -0.12], [0.6, 0.12]].map(([x, z]) => (
        <Cil key={`${x}${z}`} p={[x, 0.91, z]} r={0.085} h={0.014} c={P.grisOsc} />
      ))}
      <Cil p={[0.6, 0.94, 0.12]} r={0.12} h={0.04} c={P.negro} />
      <Caja p={[0.6, 0.945, 0.3]} s={[0.04, 0.02, 0.2]} c={P.negro} />
      {/* alacena + campana */}
      <Caja p={[0.3, 1.78, -0.145]} s={[1.0, 0.6, 0.31]} c={P.terracota} r={0.015} />
      <Caja p={[0.3, 1.78, 0.012]} s={[0.012, 0.56, 0.008]} c={P.terracotaOsc} r={0.003} />
      <Cil p={[0.22, 1.78, 0.02]} r={0.012} h={0.012} c={P.negro} rot={[D, 0, 0]} seg={8} />
      <Cil p={[0.38, 1.78, 0.02]} r={0.012} h={0.012} c={P.negro} rot={[D, 0, 0]} seg={8} />
      <Caja p={[0.35, 1.4, -0.1]} s={[0.7, 0.05, 0.4]} c={P.gris} r={0.015} />
    </>
  ),
}
