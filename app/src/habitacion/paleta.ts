// Paleta muestreada de la imagen de referencia (specs: "pastel + low-poly"). Un solo lugar: los objetos no definen colores sueltos.
export const P = {
  // ambiente
  pared: '#fdead3', piso: '#c07f5a', pisoLinea: '#a8603f',
  // maderas
  maderaOscura: '#763423', maderaMuyOscura: '#5a241c', marcoCama: '#7d4030', terracota: '#c07f5a', terracotaOsc: '#a35d3f',
  // pasteles
  crema: '#fdface', cremaOsc: '#e6d9a4', menta: '#d9faec', mentaOsc: '#a9e3cc', mentaSilla: '#c1f5e2',
  lima: '#b0e67c', durazno: '#fadfc0', salmon: '#e18d6e',
  // saturados de la referencia
  rojo: '#ce442c', rojoLibro: '#c02f1d', naranja: '#ffb355', amarillo: '#fad65a',
  verde: '#709360', hoja: '#9cbb58', hojaClara: '#b5e384',
  azul: '#39799c', teal: '#4d9aa5', tiesto: '#dc7a58',
  // neutros
  blanco: '#f7f6f7', gris: '#cfd0d0', grisOsc: '#6e7172', negro: '#2b2f33',
} as const
