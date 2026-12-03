// Punto de entrada del módulo compartido de datos.
// Uso típico en el navegador:
//
//   import { crearAlmacen, cargarDemo, urlPideDemo } from './datos/index.js';
//   const almacen = crearAlmacen();
//   if (urlPideDemo()) cargarDemo(almacen);
//   const { estado, progreso } = almacen.calcularEstado('fumar');
//   const r = almacen.guardarRegistro('fumar', '2026-12-01', 4);
//   if (r.cambioDeEstado) habitacion.aplicarEstado(r.despues.estado, { animar: true });

export * from './catalogo.js';
export * from './fechas.js';
export * from './calculo.js';
export * from './almacen.js';
export * from './demo.js';
export * from './recomendaciones.js';
export * from './citas.js';
