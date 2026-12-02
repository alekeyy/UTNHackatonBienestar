// Imprime el estado de la demo y la carga en vivo de Fumar, paso a paso.
// Uso: npm run demo:datos
import { crearAlmacen, crearStorageEnMemoria, cargarDemo, diasEnVivoFumar } from '../src/datos/index.js';

const almacen = crearAlmacen({ storage: crearStorageEnMemoria() });
cargarDemo(almacen);

const pct = (p) => `${Math.round(p * 100)}%`;
console.log(`Hoy: ${almacen.hoy()}\n\nPasillo:`);
for (const h of almacen.resumen()) {
  console.log(
    `  ${h.nombre.padEnd(8)} estado ${h.estado}  progreso ${pct(h.progreso).padStart(4)}  ` +
      `prom. ${h.promedioReciente.toFixed(2)} ${h.unidadCorta}  tendencia ${h.tendencia}  ` +
      `días ${h.diasCargados}${h.trofeo ? `  🏆 ${h.trofeoObtenido}` : ''}`
  );
}

console.log('\nCarga en vivo de Fumar:');
for (const { fecha, valor } of diasEnVivoFumar(almacen.hoy())) {
  const r = almacen.guardarRegistro('fumar', fecha, valor);
  console.log(
    `  ${fecha} = ${valor}  ->  estado ${r.despues.estado}  progreso ${pct(r.despues.progreso)}` +
      (r.cambioDeEstado ? `   ✨ transición ${r.antes.estado} → ${r.despues.estado}` : '')
  );
}
