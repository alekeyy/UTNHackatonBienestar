# Paleta — Bene Stare

Colores del diseño isométrico, medidos sobre las cuatro maquetas del 2026-12-02. Consultar antes de agregar cualquier color.

- **En código:** `app/src/mundo/paleta.ts` (3D y SVG) y las variables de `app/src/index.css` (interfaz). Un test (`app/tests/movimiento.test.js`) falla si un color de `paleta.ts` no está en este documento.
- **Derivado** = no aparece en las maquetas; se eligió para que combine y se puede ajustar.

## Interfaz

| Rol | Hex | Uso |
|---|---|---|
| Fondo | `#14232b` | Toda la pantalla. También texto sobre claro o sobre acento |
| Panel / borde | `#1b313b` / `#3f5a66` | Pop-up de la computadora |
| Tarjeta / borde | `#223a45` / `#5b7580` | Tarjetas, chips, campos |
| Texto | `#f2f5f4` | Texto principal y globo de cita |
| Texto suave | `#b7c8cc` | Ayudas, rótulos, notas |
| Borde | `#8fa6ad` | Teclas e insignias |
| Acento | `#9be3d3` | Acción principal, píldora "E", selección, pantalla encendida |

El acento es uno solo: si todo es menta, nada es importante. Errores y acciones de borrado usan el ámbar del torso (`#f2b366`), sin rojo: el tono es sin culpa.

## Regla de las tres caras

Todo bloque muestra **arriba clara, derecha media, izquierda oscura**. Las plataformas y paredes usan colores exactos sin luz; los objetos usan un solo color (la cara de arriba) y la luz del mundo da las otras dos. Excepción: las paredes del fondo, la izquierda es más oscura que la derecha.

| Elemento | Arriba | Derecha | Izquierda |
|---|---|---|---|
| Plataforma | color del piso | `#335563` | `#2a4650` |
| Plataforma a lo lejos | color a lo lejos | `#233c47` | `#1f343e` |
| Bloque a lo lejos | `#6c7b7d` | `#506367` | `#415459` |
| Torso | `#f2b366` | `#e0a055` | `#c98b45` |
| Piernas | `#3f5c71` (derivado, no se ve) | `#355062` | `#2b4150` |
| Cabeza | `#f1d3b3` | `#ddbb99` | `#c9a584` |
| Madera | `#d9b68c` | `#b8946d` | `#9c7c59` |
| Cama | `#dce4ea` | `#a9b5c4` | `#8d9aab` |
| Almohada | `#f5f1e8` | `#d3cdbf` | `#b9b3a6` |
| Vela | `#f7e3a1` | `#e4cf86` | `#cdb86e` |
| Planta | `#5fa37e` | `#4c8c69` | — |
| Maceta | `#ae654b` | `#ae654b` | `#94533d` |
| Monitor | `#22313a` | `#1b2a32` | `#162229` |

Madera oscura `#9c7c59` y metal `#a9b5c4` reutilizan caras de la tabla. Humo: `#8fa6ad`. Escalones de la intro: `#74a89c` (el menta del botón de volver al pasar el mouse). Violeta de los pensamientos de Sueño y de Morfeo: `#b3a1e6` (derivado). Sombra de la persona: `#000000` al 25 %.

## Lugares

| Lugar | Piso | Pared izq. | Pared der. | A lo lejos |
|---|---|---|---|---|
| Sala de gestión | `#5e8c82` | — | — | — |
| Sueño (violeta) | `#8a7f9e` | `#4e4a6b` | `#5c577a` | `#4f5969` |
| Fumar (tierra) | `#a08b85` (derivado) | `#5f4f4c` (derivado) | `#705d58` (derivado) | `#5a5758` |
| Pantalla (petróleo) | `#6a8f93` (derivado) | `#3a5963` (derivado) | `#466873` (derivado) | `#41595a` |

Cada habitación conserva su matiz en los tres estados (HSL, sobre el color de la tabla, que es el estado 2):

| Estado | Saturación | Luminosidad |
|---|---|---|
| 1 | −5 | −7 |
| 2 | 0 | 0 |
| 3 | +4 | +7 |

## Tipografía

Space Grotesk (OFL), servida desde `app/public/fonts/`. Título 500, cabeceras y botones principales 600, texto 400.

## No usar

La paleta anterior: crema `#fdf2eb`, salmón `#f8a480`, terracota `#bf4e50` y los degradés pastel de fondo. Tampoco sombras suaves, aristas redondeadas en 3D ni texturas.
