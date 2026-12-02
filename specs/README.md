# Specs — Bene Stare (Hackatón UTN, bienestar)

Sitio web con un juego 3D en una casa: cada hábito tiene su habitación y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien).

**Empezá por [10-cambios-grill-2026-12-02.md](10-cambios-grill-2026-12-02.md)** y después [14-plan-implementacion.md](14-plan-implementacion.md). Lo último decidido e implementado: [15-navegacion-y-recomendaciones.md](15-navegacion-y-recomendaciones.md). Colores: [`../PALETA.md`](../PALETA.md).

**Trabajo del hackatón: [tickets/README.md](tickets/README.md)** (17 tickets con bloqueantes, generados el 2026-12-02; son anteriores a las specs 10 a 15: si se contradicen, mandan las specs). Glosario en [`../CONTEXT.md`](../CONTEXT.md).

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
| [10-cambios-grill-2026-12-02.md](10-cambios-grill-2026-12-02.md) | **Bene Stare: cambios acordados** (manda sobre 00 a 09) | **Leer primero** |
| [11-entrada-y-mundo.md](11-entrada-y-mundo.md) | Entrada, mundo isométrico, controles, cámara | P0 |
| [12-computadora-y-datos.md](12-computadora-y-datos.md) | Declaración, carga, reinicio, localStorage | P0 |
| [13-personajes-y-cuadro.md](13-personajes-y-cuadro.md) | Personajes, frases, cuadro de monitoreo | P1 |
| [14-plan-implementacion.md](14-plan-implementacion.md) | Tareas, dependencias, riesgos y demo | — |
| [15-navegacion-y-recomendaciones.md](15-navegacion-y-recomendaciones.md) | Viaje por computadora, objetivos recomendados, botón de volver (manda sobre 10 a 14) | Implementado |

Las specs 10 a 14 mandan sobre las anteriores. Entre las specs 00 a 09, manda el diseño original. Lo marcado como *propuesta* (zona de tolerancia, tendencia) es una concreción de Claude: ajustarlo en equipo si hace falta.
