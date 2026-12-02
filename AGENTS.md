# Reglas para agentes — Bene Stare

## Antes de empezar

- **Qué construir:** leé `specs/README.md`. Ahí está qué spec manda.
- **Cómo nombrar:** usá los términos de `CONTEXT.md`. Si una spec y `CONTEXT.md` usan palabras distintas, preguntá cuál va.
- **Estado del repo:** corré `git status`. Varias personas y agentes trabajan a la vez: lo que no hiciste vos no se toca ni entra en tu commit.

## Reutilizar antes de crear

Antes de escribir una función, componente o tipo, buscá si ya existe. Elegí la primera opción que resuelva el problema completo:

1. No hacerlo, si la spec no lo pide.
2. Usar o extender lo que ya está en el repo.
3. Usar la plataforma (JavaScript, navegador) o una dependencia ya instalada.
4. Escribir lo mínimo.

Dónde está lo que más se repite (buscá el nombre si el archivo se movió):

| Necesitás | Usá |
|---|---|
| Nombre, unidad, rango o validación de un hábito | `HABITOS` y `validar*` en `app/src/datos/catalogo.js` |
| Fechas | `app/src/datos/fechas.js` |
| Progreso, estado, tendencia | `app/src/datos/calculo.js` |
| Leer o guardar datos | `crearAlmacen` en `app/src/datos/almacen.js` |
| Datos de demo | `app/src/datos/demo.js` |
| Un objeto nuevo en una habitación | Una entrada en `OBJETOS` |
| Dibujar formas y colores | `formas.tsx` y la paleta `P` de `paleta.ts` |
| Cómo se ve una habitación | Su entrada en `SALAS` |

## Código

- **Nombres descriptivos, en español:** una función dice qué hace (`calcularProgreso`, `borrarHabito`); un booleano se lee como pregunta (`estaCerrada`). Vale también para los textos de la interfaz.
- **Una función, una tarea.** Si para nombrarla hace falta una "y", son dos.
- **Cada capa en su lugar:** `datos/` calcula y guarda, sin React ni Three.js. La parte 3D dibuja y recibe todo por props o config. Los componentes conectan las dos.
- **Una sola fuente por dato:** lo que se puede calcular no se guarda. La excepción es el trofeo, porque es permanente.
- **Abstraer con el segundo uso real**, no antes.
- **Comentarios:** solo el porqué que el código no muestra, en una línea.
- **Atajos con límite conocido:** `// shortcut: <límite>, <cuándo mejorarlo>`.

## Debatir antes de cambiar

Estos cambios se proponen y se aplican recién con el OK del equipo:

- `AGENTS.md`, `CONTEXT.md` y cualquier decisión de `specs/`.
- Crear, mover o renombrar carpetas, y dónde va un archivo nuevo que no encaja en las existentes.
- Contratos compartidos: el tipo de `SALAS`, la API de `crearAlmacen` y el formato de `casa-habitos:v1`.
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
npm run lint                          # sin errores ni avisos nuevos
node --test tests/*.test.js           # llega con el módulo de datos
npx tsx src/demo/estado.check.ts      # mientras exista el archivo
```

La lógica nueva tiene al menos un test. Se cumple cada criterio de aceptación de la spec, y lo que no probaste lo decís.
