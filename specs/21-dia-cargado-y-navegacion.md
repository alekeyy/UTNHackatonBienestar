# Spec 21 — Día ya cargado en la computadora — PROPUESTA REFINADA

> **Propuesta refinada, pendiente de OK del equipo.** No implementar hasta aprobarla.
> Alcance: solo la parte 1. La navegación con bloque isométrico queda fuera por ahora (ver "Fuera de alcance").

Prioridad: **P1** (mejora la demo: se ve el estado del día antes de volver a cargarlo).

## Qué cambia

**Hoy:** al elegir un hábito declarado, la computadora muestra el mismo formulario siempre. Si hoy ya hay un dato, el contador aparece con el valor y el botón dice "Guardar cambios". No se ve claro que el día ya está cargado.

**Propuesta:** la computadora tiene dos estados para el día elegido:

| Estado | Cuándo | Qué muestra |
|---|---|---|
| **Pendiente** | El día elegido no tiene dato | Contador vacío (desde el último valor), botón **Guardar** (como hoy) |
| **Cargado** | El día elegido ya tiene dato | Un aviso de confirmación con el valor guardado ("Hoy ya cargaste: 4 cigarrillos ✓"), el valor en solo lectura y el botón **Modificar** |

- **Modificar** pasa al formulario con el valor actual. Ahí aparecen **Guardar cambios** y **Cancelar** (vuelve al estado Cargado sin guardar).
- Vale para cualquier día elegido en los chips, no solo para hoy. El aviso dice "Hoy" o "El martes" según corresponda.
- Modificar un día cargado sigue permitido: lo único que cambia es la interfaz, no la regla (spec 12: "volver a cargar un día lo edita").
- El aviso de "cargado" no cuenta como dato nuevo: no cambia el estado de la habitación ni dispara la cámara.
- No se agrega borrar un día. Un día sin dato se deja sin cargar; no hay botón para quitarlo.

## Criterios de aceptación

- [ ] Un día con dato muestra el estado "Cargado" con el valor guardado y no el formulario.
- [ ] "Modificar" abre el formulario con el valor actual; "Cancelar" vuelve a "Cargado" sin cambiar nada.
- [ ] Guardar una modificación cambia el valor y, si corresponde, la habitación (como hoy).
- [ ] Un día sin dato sigue mostrando el formulario de "Guardar".
- [ ] Los tests de `almacen` y la regla de edición pasan.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 12, "Carga diaria"**: sin conflicto de reglas. Cambia cómo se ve el día ya cargado.

## Fuera de alcance (por ahora)

- **Navegación con el bloque isométrico** (la lista de habitaciones desde la sala de gestión): se omite en esta spec. Cuando se retome, el punto de entrada será el botón **Hábitos** del pop-up de la computadora, no el bloque de `Volver`.
- **Borrar un día**: no se agrega.
