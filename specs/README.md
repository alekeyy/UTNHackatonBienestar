# Specs — Casa de hábitos (Hackatón UTN, bienestar)

Sitio web con un juego 3D en una casa: cada hábito tiene su habitación y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien).

**Empezá por [07-prototipo-visual.md](07-prototipo-visual.md)** (prototipo antes de repartir trabajo). Después, [PRIORIDADES.md](PRIORIDADES.md) (a reescribir para ~10 h).

| Archivo | Contenido | Prioridad |
|---|---|---|
| [PRIORIDADES.md](PRIORIDADES.md) | Backlog P0/P1/P2, orden de corte, plan de 48 h | — |
| [00-diseno-original.md](00-diseno-original.md) | Diseño acordado en la sesión de grill (fuente de verdad) | — |
| [01-modulo-datos.md](01-modulo-datos.md) | Formato de datos, localStorage, cálculo de estado/progreso/tendencia | P0 |
| [02-flujo-pantallas.md](02-flujo-pantallas.md) | Onboarding, pasillo, habitación, carga de días | P0 / P1 / P2 |
| [03-habitaciones.md](03-habitaciones.md) | Contrato de habitación, 3 estados visuales, transición | P0 |
| [04-citas.md](04-citas.md) | Personaje, tarjetas con conversiones y fuentes | P1 |
| [05-retencion.md](05-retencion.md) | Trofeo, galería, sin rachas, visión futura | P1 / P2 |
| [06-demo.md](06-demo.md) | Guión de 3 min y datos precargados | P0 |
| [07-prototipo-visual.md](07-prototipo-visual.md) | Prototipo: landing + habitación Fumar en primera persona + transición de estados. Decisiones del grill del 2026-12-02 | **Primero** |
| [08-diseno-isometrico.md](08-diseno-isometrico.md) | Diseño base propuesto: habitaciones isométricas en corte, carrusel con deslizamiento, candado sin datos, pop-up de carga, humo | Propuesta |
| [09-persistencia-y-estado.md](09-persistencia-y-estado.md) | Diseño: localStorage con el módulo de datos, estado 1/2/3 por habitación derivado de los datos, override de debug | Diseño |

Si un spec contradice al diseño original, manda el diseño original. Lo marcado como *propuesta* (zona de tolerancia, tendencia) es una concreción de Claude: ajustarlo en equipo si hace falta.
