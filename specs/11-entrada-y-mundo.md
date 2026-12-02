# Spec 11 — Entrada y mundo isométrico

Prioridad: **P0**. Contexto: [10-cambios](10-cambios-grill-2026-12-02.md).

## Entrada

- Pantalla lisa con "Bene Stare" y un botón **Ingresar**. Sin canvas 3D, scroll ni texto extra.
- Ingresar: fundido corto y aparece la sala de gestión.

## Mundo

- Un solo `<Canvas>`. La sala de gestión está en el centro; Fumar, Pantalla y Sueño se ven a lo lejos como escenografía.
- A una habitación se viaja solo desde la computadora (*Ir a la habitación*). Se vuelve con el bloque *Sala de gestión* o Esc.
- Los objetos son bloques de pocas cajas con los colores de [`PALETA.md`](../PALETA.md).
- La sala de gestión tiene el personaje del usuario y un escritorio con computadora.

## Cámara

- Ortográfica, isométrica, sin rotación ni zoom del usuario. Sigue al personaje.

## Controles

| Acción | Teclado | Mouse |
|---|---|---|
| Moverse | WASD (W = arriba en pantalla) | Clic en el piso |
| Interactuar (computadora, personaje, cuadro) | E estando cerca | Clic en el objeto: camina hasta él y lo abre |

- No se puede salir de la plataforma.
- Con un pop-up abierto, el personaje no se mueve y las teclas escriben en el formulario. Esc cierra.
- El clic camina en línea recta; no hace falta pathfinding general.

## Habitación sin datos

- Sin ningún día cargado: humo y candado, visible desde la gestión.
- La computadora no ofrece ir hasta cargar el primer día.

## Cambio de estado

Cuando guardar un dato cambia el estado o abre una habitación:

1. Se cierra el pop-up.
2. La cámara viaja a la habitación (~1 s).
3. Transición animada.
4. La cámara vuelve al personaje. El movimiento queda bloqueado durante la secuencia.

## Debug

`?debug=1` muestra el selector de estado 1/2/3 dentro de una habitación.

## Criterios de aceptación

- [ ] Se entra con un clic y se llega a la gestión.
- [ ] Se llega a una habitación abierta desde la computadora, se recorre con WASD y con clic, y se vuelve.
- [ ] No se puede entrar a una habitación sin datos.
- [ ] Un cambio de estado se ve con el viaje de cámara.
- [ ] Funciona fluido en la máquina de la presentación con las 4 plataformas a la vista.
