# Bene Stare (Hackatón UTN, bienestar)

Juego web 3D en una casa isométrica: cada **hábito** que la persona quiere cambiar (fumar, sueño, pantalla) es una **habitación**, y la habitación refleja cómo viene esa persona (estado 1 mal / 2 normal / 3 bien). Cada persona se compara solo con su propio **punto de partida**; un día sin dato es neutro, sin rachas ni culpa. Funciona sin red: los datos quedan en el navegador (`localStorage`).

Glosario: [`CONTEXT.md`](CONTEXT.md). Colores: [`PALETA.md`](PALETA.md). Reglas para agentes: [`AGENTS.md`](AGENTS.md). Presentación de la hackatón: [`presentacion/`](presentacion/).

## Instalar y correr en tu computadora

Funciona en Windows, macOS y Linux. No hace falta conexión una vez instalado.

### 1. Instalar Node.js

Necesitás [Node.js](https://nodejs.org/) **22.12 o más nuevo** (trae `npm`).

| Sistema | Cómo |
|---|---|
| **Windows** | Descargá el instalador **LTS** (`.msi`) de [nodejs.org](https://nodejs.org/) y seguí el asistente con las opciones por defecto. Después abrí **PowerShell** o **Símbolo del sistema**. |
| **macOS** | Descargá el instalador **LTS** (`.pkg`) de [nodejs.org](https://nodejs.org/), o con Homebrew: `brew install node`. Después abrí **Terminal**. |
| **Linux** | Usá el instalador de [nodejs.org/download](https://nodejs.org/en/download) (tiene los comandos para tu distribución) o [nvm](https://github.com/nvm-sh/nvm): `nvm install --lts`. Los paquetes de `apt` suelen traer una versión vieja. |

Comprobá la versión (tiene que decir `v22.12` o más):

```bash
node --version
```

### 2. Descargar el proyecto

Con Git:

```bash
git clone https://github.com/alekeyy/UTNHackatonBienestar.git
cd UTNHackatonBienestar
```

Sin Git: en la [página del repo](https://github.com/alekeyy/UTNHackatonBienestar), **Code › Download ZIP**, descomprimilo y abrí la terminal dentro de la carpeta.

### 3. Instalar dependencias y arrancar

```bash
cd app
npm ci         # instala las dependencias (la primera vez y cuando cambien)
npm run dev    # inicia la aplicación
```

La terminal muestra `Local: http://localhost:5173/`. Dejala abierta mientras jugás; para detener la aplicación: `Ctrl + C`.

### 4. Abrir en el navegador

Escribí <http://localhost:5173> en la barra de direcciones. Sirve cualquier navegador actual con WebGL (el 3D):

| Navegador | Notas |
|---|---|
| **Chrome** / **Edge** / **Brave** | Funcionan directo. Si el 3D no aparece, revisá que esté activa la **aceleración por hardware**: Configuración › Sistema. |
| **Firefox** | Funciona directo. Aceleración por hardware: Configuración › General › Rendimiento. |
| **Safari** (macOS) | Funciona directo con macOS actualizado. |

Para tenerla a mano, agregala a favoritos (`Ctrl + D`, en Mac `Cmd + D`).

Para tener en cuenta:

- **Los datos quedan en cada navegador.** Lo que cargues en Chrome no aparece en Firefox ni en una ventana de incógnito, y se pierde si borrás los datos del sitio.
- **La música** arranca después del primer clic o tecla: los navegadores no dejan sonar audio antes.
- **Modo demo:** agregá `?demo=1` a la dirección (<http://localhost:5173/?demo=1>). Reinicia los datos a un usuario precargado: Fumar arranca en estado 1 y le faltan los últimos 5 días; cargando 2 cigarrillos por día pasa a estado 2 y después a 3. Guion completo en [`presentacion/README.md`](presentacion/README.md).

### Si algo falla

| Problema | Qué hacer |
|---|---|
| `node` o `npm` no se reconoce | Cerrá y volvé a abrir la terminal después de instalar Node. En Windows, si sigue, reiniciá. |
| `npm ci` da error de versión o de motor | Actualizá Node a 22.12 o más (`node --version`). |
| En Windows, PowerShell dice que los scripts están deshabilitados | Usá **Símbolo del sistema** (`cmd`) o corré una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. |
| El puerto 5173 está ocupado | Vite usa el siguiente libre: abrí la dirección que muestra la terminal. |
| La pantalla queda en blanco o sin 3D | Activá la aceleración por hardware o probá con otro navegador. |

### Versión compilada (sin modo desarrollo)

```bash
cd app
npm run build     # genera app/dist
npm run preview   # la sirve en http://localhost:4173
```

### Verificar antes de entregar

Desde `app/`:

```bash
npm run build   # compila TypeScript y genera app/dist
npm run lint    # sin errores ni avisos
npm test        # tests de node (app/tests)
```

**Deploy:** [`vercel.json`](vercel.json) instala y compila desde `app/` y publica `app/dist`.

## Cómo se juega

1. **Intro** (solo la primera vez en este navegador) y **Ayuda**, que se vuelve a abrir con su botón.
2. En la **sala de gestión**, la **computadora** (tecla `E` al estar cerca, o clic) sirve para declarar un hábito con su punto de partida, elegir un **objetivo** (tres recomendaciones: *De a poquito*, *A buen ritmo*, *Con todo*, o a mano) y cargar el registro de cada día. Un día ya cargado muestra su valor y se puede modificar.
3. Una habitación sin datos tiene humo y candado. Con el primer día cargado se abre, y se entra **caminando** hacia ella (se resalta al acercarse), con **clic** sobre ella o desde la computadora.
4. Adentro, la habitación cambia de colores y objetos según el estado. El personaje (Bene-buddy) dice una cita calculada con los datos de la persona al acercarse; con `E` dice otra.
5. Se vuelve a la sala de gestión caminando hasta la baldosa de salida, con el botón *Sala de gestión* o con `Esc`.
6. Suena un loop de piano que sigue el estado del lugar; tiene botón de silencio.

Moverse: `WASD` o flechas, o clic en el piso.

## Specs

**Las specs viven en la rama `main`**, carpeta [`specs/`](https://github.com/alekeyy/UTNHackatonBienestar/tree/main/specs). Las implementadas pasan a [`specs/done/`](https://github.com/alekeyy/UTNHackatonBienestar/tree/main/specs/done).

**Qué spec manda:** una spec más nueva manda sobre las anteriores donde se contradigan. En concreto: la 15 manda sobre las 10 a 14; las 10 a 14 mandan sobre las 00 a 09; entre las 00 a 09 manda el diseño original (00). Las implementadas (16 a 27) dicen al final qué cambian de las anteriores.

**Para empezar:** [10](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/10-cambios-grill-2026-12-02.md) (cambios acordados), [14](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/14-plan-implementacion.md) (plan) y [15](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/15-navegacion-y-recomendaciones.md) (cómo se navega hoy).

> Hay números repetidos: 16, 17 y 18 existen como spec implementada (en `done/`) y como borrador (en `specs/`). Son specs distintas; nombralas por número y título.

### Implementadas

| Spec | Qué hace | PR |
|---|---|---|
| [15 Navegación y recomendaciones](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/15-navegacion-y-recomendaciones.md) | Viaje desde la computadora, objetivos recomendados, botón de volver. Manda sobre 10 a 14 | — |
| [16 Contenido de habitaciones](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/16-contenido-de-habitaciones.md) | Personajes, 10 citas por habitación, efectos. Pendientes: guitarra, ventana de Fumar, luz que parpadea en Sueño | — |
| [17 Intro y ayuda](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/17-intro-y-ayuda.md) | Intro de cuatro pantallas y Ayuda de la sala de gestión | — |
| [18 Habitaciones desacopladas](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/18-habitaciones-desacopladas.md) | Cada habitación en su carpeta, sin importar de otra | — |
| [20 Viaje por clic](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/20-viaje-por-clic.md) | Clic en una habitación abierta para viajar a ella | #4 |
| [21 Día cargado](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/21-dia-cargado-y-navegacion.md) | La computadora muestra el día ya cargado y permite modificarlo | #5 |
| [25 Intro solo al entrar](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/done/25-intro-solo-al-entrar.md) | La intro y la Ayuda solo en la primera entrada | #7 |
| [26 Música por estado](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/26-musica-por-estado.md) | Loop de piano que sigue el estado, con botón de silencio | #8 |
| [27 Entrar caminando](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/27-entrar-caminando.md) | Entrar y volver caminando, con resalte y fundido. Reemplaza "solo por clic" de la 20 | #9 |

26 y 27 están implementadas pero todavía no se movieron a `done/`.

### Borradores (sin implementar)

| Spec | Tema | Prioridad |
|---|---|---|
| [16 Ritmo del progreso](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/16-ritmo-del-progreso.md) | Mínimo de días cargados para cada estado | — |
| [17 Después del objetivo](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/17-despues-del-objetivo.md) | Ponerse un objetivo más difícil, ver el trofeo | — |
| [18 Varias interacciones](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/18-varias-interacciones.md) | Más de un objeto interactivo por habitación | — |
| [19 Cuadro de monitoreo](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/19-cuadro-de-monitoreo.md) | Gráfico del hábito en la pared. Depende de la 18 | P1 |
| [22 Paleta por estado](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/22-paleta-por-estado.md) | Más diferencia de color entre estados | P1 |
| [23 Camino entre estados](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/23-camino-entre-estados.md) | Regla de objetos por estado en cada habitación | P1 |
| [24 Diagrama de arquitectura](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/24-diagrama-arquitectura.md) | Diagrama Mermaid en este README | P2 |

### Base del diseño

| Spec | Contenido |
|---|---|
| [PRIORIDADES](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/PRIORIDADES.md) | Backlog P0/P1/P2 y orden de corte |
| [00 Diseño original](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/00-diseno-original.md) | Diseño acordado en la sesión de grill |
| [01 Módulo de datos](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/01-modulo-datos.md) | Formato de datos, `localStorage`, estado, progreso y tendencia |
| [02 Flujo de pantallas](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/02-flujo-pantallas.md) | Onboarding, pasillo, habitación, carga de días |
| [03 Habitaciones](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/03-habitaciones.md) | Contrato de habitación, 3 estados visuales |
| [04 Citas](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/04-citas.md) | Personaje, tarjetas con conversiones y fuentes |
| [05 Retención](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/05-retencion.md) | Trofeo, galería, sin rachas |
| [06 Demo](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/06-demo.md) | Guion de 3 min y datos precargados |
| [07 Prototipo visual](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/07-prototipo-visual.md) | Landing y transición de estados |
| [08 Diseño isométrico](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/08-diseno-isometrico.md) | Habitaciones isométricas, candado, humo |
| [09 Persistencia y estado](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/09-persistencia-y-estado.md) | Estado 1/2/3 derivado de los datos |
| [10 Cambios del grill](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/10-cambios-grill-2026-12-02.md) | **Bene Stare: cambios acordados** (manda sobre 00 a 09) |
| [11 Entrada y mundo](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/11-entrada-y-mundo.md) | Mundo isométrico, controles, cámara |
| [12 Computadora y datos](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/12-computadora-y-datos.md) | Declaración, carga, reinicio |
| [13 Personajes y cuadro](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/13-personajes-y-cuadro.md) | Personajes, frases, cuadro de monitoreo |
| [14 Plan de implementación](https://github.com/alekeyy/UTNHackatonBienestar/blob/main/specs/14-plan-implementacion.md) | Tareas, dependencias, riesgos y demo |

Lo marcado como *propuesta* en una spec (zona de tolerancia, tendencia) es una concreción de Claude: ajustarlo en equipo si hace falta.
