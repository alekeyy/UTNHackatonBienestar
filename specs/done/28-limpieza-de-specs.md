# Spec 28 — Limpieza de specs — IMPLEMENTADA

> **Estado: implementada** en `main`, donde viven las specs. `dev` no tiene carpeta `specs/`.

## Problema

En `specs/` había ideas que ya no usamos (carrusel, primera persona, pasillo con puertas) mezcladas con las vigentes. Quien llega nuevo no sabe cuál seguir.

## Qué cambia

| Grupo | Specs | Qué se hace |
|---|---|---|
| Ya no se usan | 02, 04, 07, 08 y PRIORIDADES | Se borran |
| Terminadas | 26 (PR #8) y 27 (PR #9) | Pasan a `done/` |
| Ideas para el futuro | Borradores 16, 17, 18, 19, 22, 23 y 24 | No se tocan |
| El resto | 00, 01, 03, 05, 06 y 09 a 14 | Quedan. Solo se corrigen links (09 y 14) y se suman tres ideas (05) |

También se arreglan los links rotos dentro de `specs/`.

## Qué se conserva para el futuro

- Los siete borradores de la tabla.
- Tres ideas que solo estaban en specs borradas pasan a la spec 05: más hábitos, citas con actividades alternativas y modelos de Blender.

Para leer una spec borrada: `git show d3b34fc:specs/02-flujo-pantallas.md`.

## Pendiente

- **README:** sus tablas enlazan las specs que se borraron y las que se movieron. El PR #10 reescribe esas tablas: se corrige ahí o después de mergearlo.
- **Código:** cuatro comentarios de `dev` apuntan a una ruta vieja: `datos/citas.js` (16), `datos/recomendaciones.js` (15), `musica/patrones.js` (26) y `tests/estructura.test.js` (18). Ahora están en `done/`. Es solo texto.

## Criterios de aceptación

- [x] Las cinco specs no están en `main`.
- [x] Ningún link a otro documento dentro de `specs/` está roto.
- [x] Los borradores 16 a 24 no cambian.
- [x] 26 y 27 están en `done/`.

## Qué queda fuera

- Renumerar: 16, 17 y 18 existen dos veces (borrador y `done/`).
- Poner al día las specs que quedan.
