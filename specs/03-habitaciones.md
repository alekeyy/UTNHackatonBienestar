# Spec 03 — Habitaciones y estados visuales

Prioridad: **P0** (3 habitaciones + 3 estados + transición). Fuente: [diseño original](00-diseno-original.md) § Idea.

Cada integrante es dueño de una habitación. Todas reciben `estado` (1/2/3) calculado desde los datos y lo representan.

## Reglas comunes

- Los 3 estados se logran con color, objetos y humo (no hace falta modelar 3 habitaciones distintas). La luz es la misma en todas ([spec 15](15-navegacion-y-recomendaciones.md)).
- **Transición animada** (~1,5–2 s), sin saltos. Es el momento central de la demo ([spec 11](11-entrada-y-mundo.md)).
- Assets: bloques de pocas cajas, 1 unidad = 1 metro, origen en la base. Si es de otra persona, licencia libre anotada en `app/public/assets/CREDITOS.md`.

## Sueño — dueño: S

| Estado | Idea de ambientación (a definir por el dueño) |
|---|---|
| 1 | Cama desordenada, pantallas encendidas |
| 2 | Algo de orden, una vela |
| 3 | Cama hecha, ambiente de descanso |

## Pantalla (`celular`) — dueño: Ce

| Estado | Idea de ambientación |
|---|---|
| 1 | Habitación dominada por el brillo de pantallas, poco movimiento |
| 2 | Pantalla presente pero con otros objetos en uso |
| 3 | Celular guardado, libros/instrumento/plantas en primer plano |

## Fumar — dueño: F

| Estado | Idea de ambientación |
|---|---|
| 1 | Mucho humo |
| 2 | Humo leve |
| 3 | Sin humo, plantas |

Reglas de tono (obligatorias):
- Tono cuidadoso, sin culpa.
- **Sin cifras alarmistas** ni comparación con el "fumador promedio".
- Acceso visible a **ayuda profesional** (línea de ayuda / recurso oficial; el dueño busca y cita el recurso local).

## Pendiente

- Elegir assets concretos por habitación y registrar licencias.

## Criterio de aceptación

- Cada habitación muestra los 3 estados claramente distinguibles a simple vista.
- El cambio de estado se ve como una transición fluida, sin saltos.
