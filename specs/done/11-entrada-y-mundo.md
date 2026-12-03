# Spec 11 — Entrada y mundo isométrico — IMPLEMENTADA

> **Estado: implementada** en `dev`. **Qué quedó distinto:** no hay puentes: se viaja como dicen las specs [15](15-navegacion-y-recomendaciones.md), [20](20-viaje-por-clic.md) y [27](27-entrar-caminando.md). La entrada es la intro de la [17](17-intro-y-ayuda.md). La cámara queda fija en cada lugar. El rendimiento no se midió.

Prioridad: **P0**. Contexto: [10-cambios](../10-cambios-grill-2026-12-02.md).

## Entrada

- Pantalla lisa con "Bene Stare" y un botón **Ingresar**. Sin canvas 3D, scroll ni texto extra.
- Ingresar: fundido corto y aparece la sala de gestión.
- Se borran `landing/Landing.tsx` y `landing/Fachada.tsx`.

## Mundo

- Un solo `<Canvas>` con 4 plataformas low-poly: gestión (centro) y Fumar, Pantalla y Sueño alrededor, unidas por puentes.
- Las habitaciones reutilizan `habitacion/`, `habitaciones/*.ts` y los objetos actuales.
- La sala de gestión tiene el personaje del usuario y un escritorio con computadora.

## Cámara

- Ortográfica, isométrica, sin rotación ni zoom del usuario. Sigue al personaje.

## Controles

| Acción | Teclado | Mouse |
|---|---|---|
| Moverse | WASD (W = arriba en pantalla) | Clic en el piso |
| Interactuar (computadora, personaje, cuadro) | E estando cerca | Clic en el objeto: camina hasta él y lo abre |

- No se puede salir de las plataformas ni de los puentes.
- Con un pop-up abierto, el personaje no se mueve y las teclas escriben en el formulario. Esc cierra.
- El clic va en línea recta pasando por el puente (puntos fijos); no hace falta pathfinding general.

## Habitación sin datos

- Sin ningún día cargado: niebla y candado, visible desde la gestión.
- El puente está bloqueado. Al acercarse o hacer clic: "Cargá tu primer día".

## Cambio de estado

Cuando guardar un dato cambia el estado o abre una habitación:

1. Se cierra el pop-up.
2. La cámara viaja a la habitación (~1 s).
3. Transición animada (la de `useTransicion`).
4. La cámara vuelve al personaje. El movimiento queda bloqueado durante la secuencia.

## Se elimina

`demo/Carrusel.tsx`, `demo/SalaIso.tsx` (reemplazado por el mundo), `habitacion/PrimeraPersona.tsx` y la vista `primera` de `App.tsx`. El selector de estado 1/2/3 queda como herramienta de debug sobre la habitación más cercana.

## Criterios de aceptación

- [ ] Se entra con un clic y se llega a la gestión.
- [ ] Se llega a una habitación abierta con WASD y con clic, y se vuelve.
- [ ] No se puede entrar a una habitación sin datos.
- [ ] Un cambio de estado se ve con el viaje de cámara.
- [ ] Funciona fluido en la máquina de la presentación con las 4 plataformas a la vez.
