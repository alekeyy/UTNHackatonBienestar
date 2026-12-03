# Spec 14 — Plan de implementación

Es la única lista de tareas.

| # | Tarea | Prioridad | Depende de | Spec |
|---|---|---|---|---|
| T1 | Módulo de datos en `app/` con las reglas nuevas y tests | P0 | — | 12 |
| T2 | Entrada con botón Ingresar | P0 | — | 11 |
| T3 | Mundo isométrico: 4 plataformas, viaje por computadora, WASD y clic | P0 | — | 11 |
| T4 | Computadora: elegir, declarar, cargar y reiniciar | P0 | T1 | 12 |
| T5 | Estado por habitación desde los datos, humo y candado | P0 | T1, T3 | 11, 12 |
| T6 | Viaje de cámara y transición | P0 | T4, T5 | 11 |
| T7 | Seed de demo con `?demo=1` | P0 | T1 | 06 |
| T8 | Cuadro de monitoreo | P1 | T1, T3 | 13 |
| T9 | Personajes y pop-up de frases | P1 | T3 | 13 |
| T10 | 30 frases y fuentes por hábito (cada dueño) | P1 | — | 13 |
| T11 | Trofeo | P1 | T5 | 05 |
| T12 | Galería | P2 | T1 | 05 |

Pendientes: T8 a T12 (ver [spec 15](15-navegacion-y-recomendaciones.md)).

**Orden de corte:** galería, trofeo, personajes 3D (queda el pop-up desde un objeto), clic para moverse (queda WASD).

## Demo (3 minutos)

1. Ingresar y mostrar la sala de gestión con usuario precargado (`?demo=1`).
2. Ir a Fumar desde la computadora (estado 1): personaje y cuadro.
3. Volver y cargar días en la computadora: la cámara muestra el cambio.
4. Cierre y visión futura.
