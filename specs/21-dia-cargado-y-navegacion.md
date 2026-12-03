# Spec 21 — Día ya cargado y navegación con bloque isométrico — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - El bloque pedido es el botón "Hábitos" del pop-up, reutilizado para ir a la habitación y volver a la sala de gestión. Sacar el menú de habitaciones.
> - El check va grande, en el medio, y solo para hoy. Mantener una forma de cargar otros días.
> - Falta borrar un día cargado.

Prioridad: **P1** (mejora la demo: se ve el estado del día y se puede ir a cualquier habitación sin volver a la computadora).

## Parte 1: estado "día cargado" en la computadora

**Hoy:** al elegir un hábito declarado, la computadora muestra el mismo formulario siempre. Si hoy ya hay un dato, el contador aparece con el valor y el botón dice "Guardar cambios". No se ve claro que el día ya está cargado.

**Propuesta:** la computadora tiene dos estados para el día elegido:

| Estado | Cuándo | Qué muestra |
|---|---|---|
| **Pendiente** | El día elegido no tiene dato | Contador vacío (desde el último valor), botón **Guardar** (como hoy) |
| **Cargado** | El día elegido ya tiene dato | Un aviso de confirmación con el valor guardado ("Hoy ya cargaste: 4 cigarrillos ✓"), el valor en solo lectura y el botón **Editar** |

- **Editar** pasa al formulario con el valor actual. Ahí aparecen **Guardar cambios** y **Cancelar** (vuelve al estado Cargado sin guardar).
- Vale para cualquier día elegido en los chips, no solo para hoy. El aviso dice "Hoy" o "El martes" según corresponda.
- Editar un día cargado sigue permitido: lo único que cambia es la interfaz, no la regla (spec 12: "volver a cargar un día lo edita").
- El aviso de "cargado" no cuenta como dato nuevo: no cambia el estado de la habitación ni dispara la cámara.

## Parte 2: navegación con el bloque isométrico

**Supuesto:** se toma "el icono isométrico" como el bloque de `Volver` (spec 15), que hoy aparece arriba a la izquierda. Los íconos de hábitos (`IconoHabito`) son de trazo plano, así que no se usan para esto.

**Propuesta:** el bloque isométrico de arriba a la izquierda sirve para moverse por la casa:

- Dentro de una habitación: muestra **Sala de gestión** (como hoy).
- En la sala de gestión: muestra el bloque sin texto de destino y abre una **lista de las tres habitaciones** con su bloque chico. Las cerradas aparecen apagadas y no se pueden elegir (spec 20, si se aprueba).
- Elegir una habitación abierta de la lista hace el mismo viaje que *Ir a la habitación* (mismo tiempo de cámara).
- Esc sigue funcionando como hoy.

## Criterios de aceptación

Parte 1:
- [ ] Un día con dato muestra el estado "Cargado" con el valor guardado y no el formulario.
- [ ] "Editar" abre el formulario con el valor actual; "Cancelar" vuelve a "Cargado" sin cambiar nada.
- [ ] Guardar una edición cambia el valor y, si corresponde, la habitación (como hoy).
- [ ] Un día sin dato sigue mostrando el formulario de "Guardar".
- [ ] Los tests de `almacen` y la regla de edición pasan.

Parte 2:
- [ ] Dentro de una habitación, el bloque isométrico vuelve a la sala de gestión.
- [ ] En la sala de gestión, el bloque abre la lista de las tres habitaciones.
- [ ] Una habitación cerrada en la lista no responde.
- [ ] Elegir una habitación abierta lleva a ella con el mismo viaje que *Ir a la habitación*.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 12, "Carga diaria"**: sin conflicto de reglas. Cambia cómo se ve el día ya cargado.
- **Spec 15, "Botón de volver"**: amplía el bloque: en la sala de gestión ya no solo vuelve, también abre la lista. Dentro de una habitación no cambia.
- **Spec 20 (viaje por clic, borrador)**: la lista del bloque y el clic en la habitación llevan al mismo lugar. Si se aprueban las dos, se comparten la regla de "habitación elegible".

## Pregunta bloqueante

1. En la sala de gestión, ¿el bloque isométrico abre la lista de habitaciones (propuesta), o solo vuelve a la sala y las habitaciones se eligen con clic (spec 20)?
