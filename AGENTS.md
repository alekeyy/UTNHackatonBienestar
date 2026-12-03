# Reglas para agentes — Bene Stare

## Antes de empezar

- **Qué construir:** leé el README (sección de specs). Las specs viven en la rama `main`, carpeta `specs/`, y ahí está qué spec manda.
- **Cómo nombrar:** usá los términos de `CONTEXT.md`. Si una spec y `CONTEXT.md` usan palabras distintas, preguntá cuál va.
- **Estado del repo:** corré `git status`. Varias personas y agentes trabajan a la vez: lo que no hiciste vos no se toca ni entra en tu commit.

## Reutilizar antes de crear

Antes de escribir una función, componente o tipo, buscá si ya existe. Elegí la primera opción que resuelva el problema completo:

1. No hacerlo, si la spec no lo pide.
2. Usar o extender lo que ya está en el repo.
3. Usar la plataforma (JavaScript, navegador) o una dependencia ya instalada.
4. Escribir lo mínimo.

Dónde está lo que más se repite (dentro de `app/src/`):

| Necesitás | Usá |
|---|---|
| Nombre, unidad, rango o validación de un hábito | `HABITOS` y `validar*` (`datos/catalogo.js`) |
| Fechas | `datos/fechas.js` |
| Progreso, estado, tendencia | `datos/calculo.js` |
| Objetivos recomendados | `recomendar` (`datos/recomendaciones.js`) |
| Guardar datos | `almacen` (`datos/instancia.ts`) |
| Leer datos en un componente | `useHabitos` (`datos/useHabitos.ts`) |
| Cómo se ve una habitación en cada estado | Su entrada en `SALAS` (`mundo/salas.ts`) |
| Un objeto 3D nuevo | Una entrada en `OBJETOS` (`mundo/objetos.tsx`), hecha con `Caja` y `Piramide` |
| Un color | `P` (`mundo/paleta.ts`). Los colores nuevos van también en `PALETA.md`: un test lo revisa |
| Mover y chocar | `mundo/movimiento.ts` |
| Elegir un número, volver atrás | `Contador` y `Volver` (`ui/`) |
| Textos de un hábito | `frases/<id>.js` |

## Código

- **Nombres descriptivos, en español:** una función dice qué hace (`calcularProgreso`, `borrarHabito`); un booleano se lee como pregunta (`estaCerrada`). Vale también para los textos de la interfaz.
- **Una función, una tarea.** Si para nombrarla hace falta una "y", son dos.
- **Cada capa en su lugar:** `datos/` calcula y guarda, sin Three.js; React solo en `useHabitos`. `mundo/` dibuja en 3D y recibe todo por props o config. `ui/` son los pop-ups y botones. `frases/` son textos. `Juego.tsx` los conecta.
- **Una sola fuente por dato:** lo que se puede calcular no se guarda. La excepción es el trofeo, porque es permanente.
- **Abstraer con el segundo uso real**, no antes.
- **Comentarios:** solo el porqué que el código no muestra, en una línea.
- **Atajos con límite conocido:** `// shortcut: <límite>, <cuándo mejorarlo>`.

## Debatir antes de cambiar

Estos cambios se proponen y se aplican recién con el OK del equipo:

- `AGENTS.md`, `CONTEXT.md`, `PALETA.md` y cualquier decisión de specs (rama `main`).
- Crear, mover o renombrar carpetas, y dónde va un archivo nuevo que no encaja en las existentes.
- Contratos compartidos: los tipos `Sala` y `ObjetoSala`, la API de `crearAlmacen` y el formato de `casa-habitos:v1`.
- Dependencias nuevas.
- Archivos fuera de lo que nombra tu tarea.

La propuesta dice: qué cambia, por qué, a quién afecta y qué alternativa hay. Corregir un error de tipeo o un link roto no necesita debate.

## Producto

- **Sin culpa:** un día sin dato es neutro. Sin rachas ni conteos de días fallados.
- **Cada persona se compara solo con su propio punto de partida.**
- **Fumar:** sin cifras alarmistas, con acceso visible a ayuda profesional.
- **Dinero y tiempo:** solo conversiones verificables, con su fuente.
- **Sin red:** la app funciona con archivos locales.

## Terminado significa

Desde `app/`, todo esto pasa:

```bash
npm run build
npm run lint      # sin errores ni avisos
npm test
```

La lógica nueva tiene al menos un test. Se cumple cada criterio de aceptación de la spec, y lo que no probaste lo decís.
