# Spec 22 — Paleta por estado: de apagado a luminoso — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - El estado 3 queda más apagado que hoy y el estado 1 más claro que hoy.
> - La sala de gestión no tiene estados.
> - Evaluar color gradual según el progreso, y que se note también en las habitaciones a lo lejos.

Prioridad: **P1**.

## Qué problema resuelve

Hoy los tres estados de una habitación se diferencian poco: estado 1 es un poco más oscuro y menos saturado (−5 de saturación, −7 de luminosidad) y estado 3 un poco más claro (+4, +7). La diferencia se nota más en los objetos que en el color del cuarto.

La intención del producto es que el color cuente la historia: **arranca apagado y se va encendiendo**.

## Qué se propone

Cada habitación tiene su matiz (igual que hoy) y cambia su saturación y luminosidad según el estado:

| Estado | Lectura | Saturación (vs. estado 2) | Luminosidad (vs. estado 2) |
|---|---|---|---|
| 1 | apagado, casi gris | **−60 %** del valor | −5 |
| 2 | normal | 0 (color de la tabla) | 0 |
| 3 | encendido, con luz | +15 % | +8 |

- "−60 %" es sobre la saturación del estado 2 (no puntos). Así un color de `#a08b85` (fumar) queda gris cálido en el estado 1.
- El **piso y las paredes** siguen la misma regla. Los objetos (la cara de arriba) también, pero con la mitad del cambio, para que no pierdan su forma.
- El **humo** no cambia de color: se achica (ya está en `salas.ts`).
- La **luz común** del mundo no cambia (spec 15: una luz común para todos).

## Cómo se ve en el camino

- Al cambiar de estado, el color se transiciona en los mismos 2 s que ya existen (`TRANSICION` en `Juego.tsx`), sin saltos.
- El color final de cada estado se calcula en código a partir del estado 2 (HSL). No se guarda una paleta por estado a mano.

## Criterios de aceptación

- [ ] Las tres habitaciones y la sala de gestión tienen los tres estados con la regla de arriba.
- [ ] Un test calcula los colores de los tres estados desde el estado 2 y verifica que la saturación sube de 1 a 3 y que la luminosidad sube de 1 a 3.
- [ ] `PALETA.md` documenta cada color de cada estado (el test de `movimiento.test.js` sigue pasando).
- [ ] Los tres estados se distinguen a simple vista en la captura del cuadro de monitoreo y de la habitación enfocada.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **`PALETA.md`, sección "Lugares"** (tabla de saturación y luminosidad): esta spec la reemplaza con los valores de arriba.
- **Spec 15, "Colores"**: remite a `PALETA.md`, sin conflicto de contenido.

## Pregunta bloqueante

1. ¿El estado 1 es "casi gris" (−60 % de saturación, propuesta) o solo "apagado" (−30 %)? Define cuánto se nota el cambio y se puede ajustar mirando las capturas.
