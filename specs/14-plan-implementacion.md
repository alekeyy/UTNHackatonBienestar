# Spec 14 — Plan de implementación

Reemplaza el orden de PRIORIDADES (borrada, spec 28).

| # | Tarea | Prioridad | Depende de | Spec |
|---|---|---|---|---|
| T1 | Módulo de datos en `app/` con las reglas nuevas y tests | P0 | — | 12 |
| T2 | Entrada con botón Ingresar | P0 | — | 11 |
| T3 | Mundo isométrico: 4 plataformas, puentes, WASD y clic | P0 | — | 11 |
| T4 | Computadora: elegir, declarar, cargar y reiniciar | P0 | T1 | 12 |
| T5 | Estado por habitación desde los datos, niebla y candado | P0 | T1, T3 | 11, 12 |
| T6 | Viaje de cámara y transición | P0 | T4, T5 | 11 |
| T7 | Seed de demo con `?demo=1` | P0 | T1 | 06 |
| T8 | Cuadro de monitoreo | P1 | T1, T3 | 19 |
| T9 | Personajes y citas (**hecha**) | P1 | T3 | 13 |
| T10 | 10 citas por habitación (**hecha**); faltan fuentes | P1 | — | 13, 30 |
| T11 | Trofeo | P1 | T5 | 05 |
| T12 | Galería | P2 | T1 | 05 |

T1, T2, T3 y T10 pueden arrancar en paralelo.

**Riesgo principal:** T3. Hoy hay un `<Canvas>` por sala y hay que pasar a uno solo, donde las luces y la niebla son globales a la escena. Probar primero que cada habitación pueda verse distinta. Si no sale, alternativa: la ambientación de cada estado por materiales y objetos, y la niebla como la capa de humo actual.

**Orden de corte:** galería, trofeo, personajes 3D (queda el pop-up desde un objeto), clic para moverse (queda WASD).

## Demo (3 minutos)

1. Ingresar y mostrar la sala de gestión con usuario precargado (`?demo=1`).
2. Caminar a Fumar (estado 1): personaje y cuadro.
3. Volver y cargar días en la computadora: la cámara muestra el cambio.
4. Cierre y visión futura.
