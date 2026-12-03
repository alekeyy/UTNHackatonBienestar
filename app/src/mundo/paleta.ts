// Única fuente de color en código. Roles y reglas de uso en PALETA.md (un test verifica que no se desincronicen).
export const P = {
  // interfaz
  fondo: '#14232b', panel: '#1b313b', panelBorde: '#3f5a66', tarjeta: '#223a45', tarjetaBorde: '#5b7580',
  texto: '#f2f5f4', textoSuave: '#b7c8cc', borde: '#8fa6ad', acento: '#9be3d3',
  // plataformas
  losaIzq: '#2a4650', losaDer: '#335563', losaLejosIzq: '#1f343e', losaLejosDer: '#233c47', pisoGestion: '#5e8c82',
  // habitaciones: piso, pared izquierda, pared derecha y piso a lo lejos
  suenoPiso: '#8a7f9e', suenoIzq: '#4e4a6b', suenoDer: '#5c577a', suenoLejos: '#4f5969',
  fumarPiso: '#a08b85', fumarIzq: '#5f4f4c', fumarDer: '#705d58', fumarLejos: '#5a5758', // derivados
  celularPiso: '#6a8f93', celularIzq: '#3a5963', celularDer: '#466873', celularLejos: '#41595a', // derivados
  bloqueLejos: '#6c7b7d', bloqueLejosDer: '#506367', bloqueLejosIzq: '#415459',
  // persona
  torso: '#f2b366', piernas: '#3f5c71', piel: '#f1d3b3',
  // objetos (cara de arriba; las otras dos salen de la luz)
  madera: '#d9b68c', maderaOsc: '#9c7c59', hoja: '#5fa37e', maceta: '#ae654b', cama: '#dce4ea', tela: '#f5f1e8', vela: '#f7e3a1',
  monitor: '#22313a', metal: '#a9b5c4', humo: '#8fa6ad', insomnio: '#b3a1e6', escalon: '#74a89c', sombra: '#000000',
} as const
