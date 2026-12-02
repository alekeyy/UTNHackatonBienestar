# Módulo de datos

JS puro, sin dependencias ni Three.js. Spec: [`specs/01-modulo-datos.md`](../../specs/01-modulo-datos.md).

```js
import { crearAlmacen, cargarDemo, urlPideDemo } from './datos/index.js';

const almacen = crearAlmacen();          // usa localStorage (o memoria si no está disponible)
if (urlPideDemo()) cargarDemo(almacen);  // ?demo=1 resetea a los datos de la demo

// Pasillo
almacen.resumen();                       // [{ id, nombre, desbloqueada, estado, progreso, trofeo, ... }] ×3

// Habitación
const e = almacen.calcularEstado('fumar');
// e.estado (1|2|3), e.progreso (0..1), e.tendencia ('mejora'|'estable'|'empeora'|null),
// e.puedeMostrarCurva, e.trofeo, e.cambios (para la galería)
almacen.serieParaCurva('fumar');         // [{ fecha, valor }] para el gráfico

// Cargar o editar un día ('YYYY-MM-DD', sin futuro)
const r = almacen.guardarRegistro('fumar', '2026-12-01', 4);
if (r.cambioDeEstado) habitacion.aplicarEstado(r.despues.estado, { animar: true });
if (r.trofeoNuevo) habitacion.mostrarTrofeo();
```

Los errores de validación son `ErrorDeDatos` y su `message` está listo para mostrarse al usuario.

## Comandos

```bash
npm test            # tests con node:test, sin instalar nada
npm run demo:datos  # imprime el pasillo de la demo y la carga en vivo de Fumar
```

## Archivos

| Archivo | Qué hace |
|---|---|
| `catalogo.js` | Los 3 hábitos, rangos válidos, validaciones |
| `fechas.js` | Fechas locales `YYYY-MM-DD` |
| `calculo.js` | Progreso, estado con tolerancia, tendencia, historial (puro) |
| `almacen.js` | localStorage + API para las pantallas |
| `demo.js` | Datos precargados relativos a hoy + días para cargar en vivo |
