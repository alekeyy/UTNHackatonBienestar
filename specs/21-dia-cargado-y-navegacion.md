# Spec 21 — Día ya cargado y navegación con bloque isométrico — PROPUESTA REFINADA

> **Propuesta refinada, pendiente de OK del equipo.** No implementar hasta aprobarla. Hay una pregunta bloqueante abajo.
> Cambios respecto del borrador: el bloque es el de `Volver` (confirmar); se agrega *Borrar día*; la relación con spec 20 se actualiza porque ya está implementada (`specs/done/`).

Prioridad: **P1** (mejora la demo: se ve el estado del día y se puede ir a cualquier habitación sin volver a la computadora).

## Parte 1: estado "día cargado" en la computadora

**Hoy:** al elegir un hábito declarado, la computadora muestra el mismo formulario siempre. Si hoy ya hay un dato, el contador aparece con el valor y el botón dice "Guardar cambios". No se ve claro que el día ya está cargado.

**Propuesta:** la computadora tiene dos estados para el día elegido:

| Estado | Cuándo | Qué muestra |
|---|---|---|
| **Pendiente** | El día elegido no tiene dato | Contador vacío (desde el último valor), botón **Guardar** (como hoy) |
| **Cargado** | El día elegido ya tiene dato | Un aviso de confirmación con el valor guardado ("Hoy ya cargaste: 4 cigarrillos ✓"), el valor en solo lectura, y los botones **Editar** y **Borrar día** |

- **Editar** pasa al formulario con el valor actual. Ahí aparecen **Guardar cambios** y **Cancelar** (vuelve al estado Cargado sin guardar).
- **Borrar día** (propuesta, nueva): deja el día en Pendiente, es decir, sin dato. Pide confirmación en una línea ("¿Borrar el registro de hoy?", **Borrar** / **Cancelar**). Un día borrado es un día sin dato: neutro, sin culpa (AGENTS, Producto).
- Vale para cualquier día elegido en los chips, no solo para hoy. El aviso dice "Hoy" o "El martes" según corresponda.
- Editar un día cargado sigue permitido: lo único que cambia es la interfaz, no la regla (spec 12: "volver a cargar un día lo edita").
- El aviso de "cargado" no cuenta como dato nuevo: no cambia el estado de la habitación ni dispara la cámara. Borrar sí recalcula la habitación, como cualquier cambio de registro.

## Parte 2: navegación con el bloque isométrico

**Supuesto a confirmar (ver pregunta bloqueante):** el bloque es el de `Volver` (spec 15), que hoy aparece arriba a la izquierda. Los íconos de hábitos (`IconoHabito`) son de trazo plano, así que no se usan para esto.

**Propuesta:** el bloque isométrico de arriba a la izquierda sirve para moverse por la casa:

- Dentro de una habitación: muestra **Sala de gestión** (como hoy).
- En la sala de gestión: muestra el bloque sin texto de destino y abre una **lista de las tres habitaciones** con su bloque chico. Las cerradas aparecen apagadas y no se pueden elegir.
- Elegir una habitación abierta de la lista hace el mismo viaje que *Ir a la habitación* (mismo tiempo de cámara).
- Esc sigue funcionando como hoy.
- La lista es la forma con teclado y con mouse de elegir habitación desde la sala. El clic directo sobre la habitación ya está implementado (spec 20, `specs/done/`).

## Criterios de aceptación

Parte 1:
- [ ] Un día con dato muestra el estado "Cargado" con el valor guardado y no el formulario.
- [ ] "Editar" abre el formulario con el valor actual; "Cancelar" vuelve a "Cargado" sin cambiar nada.
- [ ] Guardar una edición cambia el valor y, si corresponde, la habitación (como hoy).
- [ ] "Borrar día" pide confirmación; al confirmar, el día queda Pendiente y la habitación se recalcula. Cancelar no cambia nada.
- [ ] Un día sin dato sigue mostrando el formulario de "Guardar".
- [ ] Los tests de `almacen` y la regla de edición pasan.

Parte 2:
- [ ] Dentro de una habitación, el bloque isométrico vuelve a la sala de gestión.
- [ ] En la sala de gestión, el bloque abre la lista de las tres habitaciones.
- [ ] Una habitación cerrada en la lista no responde.
- [ ] Elegir una habitación abierta lleva a ella con el mismo viaje que *Ir a la habitación*.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 12, "Carga diaria"**: sin conflicto de reglas. Cambia cómo se ve el día ya cargado, y agrega borrar un día (la spec 12 no lo tenía).
- **Spec 15, "Botón de volver"**: amplía el bloque: en la sala de gestión ya no solo vuelve, también abre la lista. Dentro de una habitación no cambia.
- **Spec 20 (viaje por clic, implementada en `specs/done/`)**: el clic ya lleva a una habitación abierta, pero solo sobre la losa. Esta spec no lo cambia. Si el equipo quiere que el clic valga en toda la habitación, eso es una corrección aparte de spec 20. La lista y el clic usan la misma regla de "habitación elegible" (`puedeElegirHabitacion`).

## Pregunta bloqueante

1. ¿El bloque que abre la lista es el de `Volver` (esta propuesta, arriba a la izquierda), o el botón **Hábitos** del pop-up de la computadora (como sugiere la nota del borrador original)? Cambia dónde vive la lista y qué se elimina del pop-up.
