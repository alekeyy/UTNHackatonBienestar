# Spec 20 — Viaje a una habitación con clic — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - El clic vale en toda la habitación, no solo en la losa.
> - Habitación cerrada: mostrar "Cargá tu primer día" (spec 11, que sí contradice a este borrador).
> - Falta una forma de elegir con teclado.

Prioridad: **P0** (es la forma de moverse por el mundo, no un extra).

## Qué cambia

Hoy, desde la sala de gestión, una habitación lejana solo se abre desde la computadora (*Ir a la habitación*). Las lejanas son escenografía (spec 15).

Con esta spec, en la sala de gestión la persona puede **hacer clic en una habitación abierta** y la cámara viaja a ella, igual que con *Ir a la habitación*. Así se puede elegir a cuál ir sin volver a la computadora.

## Reglas

| Situación | Qué pasa |
|---|---|
| Sala de gestión, habitación **abierta** (tiene datos), sin nada bloqueando | El cursor se vuelve mano al pasar sobre ella. Clic: la cámara viaja a la habitación (mismo viaje que *Ir a la habitación*). |
| Sala de gestión, habitación **cerrada** (sin datos) | No hace nada. El cursor queda normal. El cartel ya dice "· cerrada". |
| Dentro de una habitación | No aplica: se vuelve con *Sala de gestión* o Esc (spec 15). |
| Pop-up de la computadora abierto, o cámara viajando | No hace nada. |

- Solo se elige por clic. Sin confirmación: es el mismo viaje que la computadora.
- *Ir a la habitación* en la computadora sigue existiendo.

## Implementación (orientativa)

- `Habitacion` pasa un `onElegir(id)` a su losa solo cuando la habitación está abierta y no está enfocada.
- `Mundo` conecta `onElegir` con el `ir(lugar)` que ya usa la computadora.
- Se reutiliza el viaje de cámara y el `bloqueado` que ya existen (`Juego.tsx`). No hay código nuevo de cámara.
- La regla "se puede elegir" es una función pura con test: `puedeElegirHabitacion({ abierta, lugar, bloqueado })`.

## Criterios de aceptación

- [ ] Desde la sala de gestión, un clic en una habitación abierta la lleva a esa habitación.
- [ ] Una habitación cerrada no responde al clic y no cambia el cursor.
- [ ] El cursor cambia a mano sobre una habitación abierta y vuelve al normal al salir.
- [ ] El viaje por clic muestra lo mismo que *Ir a la habitación* (mismo tiempo de cámara, misma pantalla de habitación).
- [ ] *Ir a la habitación* desde la computadora sigue funcionando.
- [ ] Volver con *Sala de gestión* o Esc sigue funcionando desde cualquier habitación elegida por clic.
- [ ] La regla de elegibilidad tiene un test en `app/tests/`.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 15, tabla "Navegación", fila "Viaje a una habitación"**: dice que solo se viaja desde la computadora y que las lejanas son escenografía. Esta spec la reemplaza: también se viaja con clic.
- **Spec 11**: ya dice "clic para moverse" y no mencionaba viajar a habitaciones por clic; no hay conflicto.

## Preguntas para el equipo

1. ¿El clic vale solo sobre la losa (la base de la habitación) o también sobre los bloques grises que la acompañan? Propongo solo la losa, para no confundir con los objetos de la habitación.
2. ¿Alcanza con el clic, o también querés tecla (por ejemplo Enter o E) sobre una habitación señalada? Propongo solo clic, por ahora.
3. ¿Se mantiene *Ir a la habitación* en la computadora, o se saca porque el clic lo reemplaza? Propongo mantenerlo: es la forma clara en que la persona ya lo conoce.
