# Specs — Bene Stare (Hackatón UTN, bienestar)

Sitio web con un juego 3D en una casa: cada hábito tiene su habitación y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien).

## Iniciar la aplicación

Necesitás [Node.js](https://nodejs.org/) 22.12 o una versión más nueva.

Desde la raíz del repo:

```bash
cd app
npm ci         # instala las dependencias (la primera vez y cuando cambien)
npm run dev    # inicia la aplicación
```

Abrí en el navegador la dirección que aparece en la terminal (normalmente <http://localhost:5173>). Para detener la aplicación: `Ctrl + C`.

## Por dónde empezar con las specs

**Las specs viven en la rama `main`** (fuente de verdad, en [`specs/`](https://github.com/alekeyy/UTNHackatonBienestar/tree/main/specs)).

**Empezá por [10-cambios-grill-2026-12-02.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/10-cambios-grill-2026-12-02.md)** y después [14-plan-implementacion.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/14-plan-implementacion.md). Lo último decidido e implementado: [15-navegacion-y-recomendaciones.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/15-navegacion-y-recomendaciones.md). Colores: [`PALETA.md`](PALETA.md).

Glosario en [`CONTEXT.md`](CONTEXT.md).

| Archivo | Contenido | Prioridad |
|---|---|---|
| [00-diseno-original.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/00-diseno-original.md) | Diseño acordado en la sesión de grill (fuente de verdad) | — |
| [01-modulo-datos.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/01-modulo-datos.md) | Formato de datos, localStorage, cálculo de estado/progreso/tendencia | Implementado, en [done/](specs/done/) |
| [03-habitaciones.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/03-habitaciones.md) | Contrato de habitación, 3 estados visuales, transición | Implementado, en [done/](specs/done/) |
| [05-retencion.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/05-retencion.md) | Trofeo, galería, sin rachas, visión futura | P1 / P2 |
| [06-demo.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/06-demo.md) | Guión de 3 min y datos precargados | Implementado, en [done/](specs/done/) |
| [09-persistencia-y-estado.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/09-persistencia-y-estado.md) | Diseño: localStorage con el módulo de datos, estado 1/2/3 por habitación derivado de los datos, override de debug | Implementado, en [done/](specs/done/) |
| [10-cambios-grill-2026-12-02.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/10-cambios-grill-2026-12-02.md) | **Bene Stare: cambios acordados** (manda sobre 00 a 09) | **Leer primero** |
| [11-entrada-y-mundo.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/11-entrada-y-mundo.md) | Entrada, mundo isométrico, controles, cámara | Implementado, en [done/](specs/done/) |
| [12-computadora-y-datos.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/12-computadora-y-datos.md) | Declaración, carga, reinicio, localStorage | Implementado, en [done/](specs/done/) |
| [13-personajes-y-citas.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/13-personajes-y-citas.md) | Personajes y citas | Implementado, en [done/](specs/done/) |
| [14-plan-implementacion.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/14-plan-implementacion.md) | Tareas, dependencias, riesgos y demo | — |
| [15-navegacion-y-recomendaciones.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/15-navegacion-y-recomendaciones.md) | Viaje por computadora, objetivos recomendados, botón de volver (manda sobre 10 a 14) | Implementado, en [done/](specs/done/) |
| [19-cuadro-de-monitoreo.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/19-cuadro-de-monitoreo.md) | Cuadro de monitoreo (venía de la 13) | Borrador, P1 |
| [30-fuentes-de-las-citas.md](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/30-fuentes-de-las-citas.md) | Fuentes de las citas (venía de la 13) | Borrador, P1 |

Las specs 10 a 14 mandan sobre las anteriores. Entre las specs 00 a 09, manda el diseño original. Lo marcado como *propuesta* (zona de tolerancia, tendencia) es una concreción de Claude: ajustarlo en equipo si hace falta.

## Specs terminadas

Las specs ya implementadas están en [specs/done/](specs/done/): [01](specs/done/01-modulo-datos.md), [03](specs/done/03-habitaciones.md), [06](specs/done/06-demo.md), [09](specs/done/09-persistencia-y-estado.md), [11](specs/done/11-entrada-y-mundo.md), [12](specs/done/12-computadora-y-datos.md), [13](specs/done/13-personajes-y-citas.md), [15](specs/done/15-navegacion-y-recomendaciones.md), [16](specs/done/16-contenido-de-habitaciones.md), [17](specs/done/17-intro-y-ayuda.md), [18](specs/done/18-habitaciones-desacopladas.md), [20](specs/done/20-viaje-por-clic.md), [21](specs/done/21-dia-cargado-y-navegacion.md), [25](specs/done/25-intro-solo-al-entrar.md), [26](specs/done/26-musica-por-estado.md), [27](specs/done/27-entrar-caminando.md) y [28](specs/done/28-limpieza-de-specs.md).
