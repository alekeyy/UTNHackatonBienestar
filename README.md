# Specs — Bene Stare (Hackatón UTN, bienestar)

Sitio web con un juego 3D en una casa: cada hábito tiene su habitación y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien).

**Empezá por [10-cambios-grill-2026-12-02.md](specs/10-cambios-grill-2026-12-02.md)** y después [14-plan-implementacion.md](specs/14-plan-implementacion.md). Lo último decidido e implementado: [15-navegacion-y-recomendaciones.md](specs/15-navegacion-y-recomendaciones.md). Colores: [`PALETA.md`](PALETA.md).

**Las specs se trabajan en la rama `main`, que es la fuente de verdad.** El código más nuevo está en `dev`.

Glosario en [`CONTEXT.md`](CONTEXT.md).

| Archivo | Contenido | Prioridad |
|---|---|---|
| [PRIORIDADES.md](specs/PRIORIDADES.md) | Backlog P0/P1/P2, orden de corte, plan de 48 h | — |
| [00-diseno-original.md](specs/00-diseno-original.md) | Diseño acordado en la sesión de grill (fuente de verdad) | — |
| [01-modulo-datos.md](specs/01-modulo-datos.md) | Formato de datos, localStorage, cálculo de estado/progreso/tendencia | P0 |
| [02-flujo-pantallas.md](specs/02-flujo-pantallas.md) | Onboarding, pasillo, habitación, carga de días | P0 / P1 / P2 |
| [03-habitaciones.md](specs/03-habitaciones.md) | Contrato de habitación, 3 estados visuales, transición | P0 |
| [04-citas.md](specs/04-citas.md) | Personaje, tarjetas con conversiones y fuentes | P1 |
| [05-retencion.md](specs/05-retencion.md) | Trofeo, galería, sin rachas, visión futura | P1 / P2 |
| [06-demo.md](specs/06-demo.md) | Guión de 3 min y datos precargados | P0 |
| [07-prototipo-visual.md](specs/07-prototipo-visual.md) | Prototipo: landing + habitación Fumar en primera persona + transición de estados. Decisiones del grill del 2026-12-02 | **Primero** |
| [08-diseno-isometrico.md](specs/08-diseno-isometrico.md) | Diseño base propuesto: habitaciones isométricas en corte, carrusel con deslizamiento, candado sin datos, pop-up de carga, humo | Propuesta |
| [09-persistencia-y-estado.md](specs/09-persistencia-y-estado.md) | Diseño: localStorage con el módulo de datos, estado 1/2/3 por habitación derivado de los datos, override de debug | Diseño |
| [10-cambios-grill-2026-12-02.md](specs/10-cambios-grill-2026-12-02.md) | **Bene Stare: cambios acordados** (manda sobre 00 a 09) | **Leer primero** |
| [11-entrada-y-mundo.md](specs/11-entrada-y-mundo.md) | Entrada, mundo isométrico, controles, cámara | P0 |
| [12-computadora-y-datos.md](specs/12-computadora-y-datos.md) | Declaración, carga, reinicio, localStorage | P0 |
| [13-personajes-y-cuadro.md](specs/13-personajes-y-cuadro.md) | Personajes, frases, cuadro de monitoreo | P1 |
| [14-plan-implementacion.md](specs/14-plan-implementacion.md) | Tareas, dependencias, riesgos y demo | — |
| [15-navegacion-y-recomendaciones.md](specs/15-navegacion-y-recomendaciones.md) | Viaje por computadora, objetivos recomendados, botón de volver (manda sobre 10 a 14) | Implementado |
| [16-ritmo-del-progreso.md](specs/16-ritmo-del-progreso.md) | Cuántos días cargados pide cada estado | **Borrador, falta refinar** |
| [17-despues-del-objetivo.md](specs/17-despues-del-objetivo.md) | Objetivos nuevos, objetivo propio y trofeo visible | **Borrador, falta refinar** |
| [18-varias-interacciones.md](specs/18-varias-interacciones.md) | Varios objetos interactivos por habitación | **Borrador, falta refinar** |
| [19-cuadro-de-monitoreo.md](specs/19-cuadro-de-monitoreo.md) | Gráfico de los últimos 7 días cargados | **Borrador, falta refinar** |
| [20-viaje-por-clic.md](specs/20-viaje-por-clic.md) | Ir a una habitación haciendo clic en ella | **Borrador, falta refinar** |
| [21-dia-cargado-y-navegacion.md](specs/21-dia-cargado-y-navegacion.md) | Aviso de día ya cargado, edición y botones isométricos | **Borrador, falta refinar** |
| [22-paleta-por-estado.md](specs/22-paleta-por-estado.md) | Colores de apagado a luminoso | **Borrador, falta refinar** |
| [23-camino-entre-estados.md](specs/23-camino-entre-estados.md) | Qué objetos cambian en cada estado | **Borrador, falta refinar** |
| [24-diagrama-arquitectura.md](specs/24-diagrama-arquitectura.md) | Diagrama Mermaid de la aplicación | **Borrador, falta refinar** |

Las specs 16 a 24 son borradores: no mandan sobre ninguna hasta que se refinen. Las specs 10 a 14 mandan sobre las anteriores. Entre las specs 00 a 09, manda el diseño original. Lo marcado como *propuesta* (zona de tolerancia, tendencia) es una concreción de Claude: ajustarlo en equipo si hace falta.
