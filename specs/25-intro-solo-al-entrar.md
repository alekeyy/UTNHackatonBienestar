# Spec 25 — La intro solo se ve al entrar por primera vez — PROPUESTA

> **Propuesta, pendiente de OK del equipo.** No implementar hasta aprobarla. Hay una pregunta bloqueante abajo.

Prioridad: **P1** (en la demo, un refresh vuelve a mostrar la intro y corta el flujo).

## Problema

Hoy `App` arranca siempre en la intro (`App.tsx`: `useState(false)`). Cada recarga de la página vuelve a mostrar las cuatro pantallas, y la Ayuda (`Juego.tsx`: `useState(true)`) se abre también en cada recarga.

## Regla

La intro se muestra **solo si la persona no entró antes** en este navegador. "Entró antes" se marca al pulsar **Ingresar** (o al llegar a esa pantalla). Se vuelve a mostrar solo si se borraron los datos del sitio.

- Recargar la página, cerrar y volver a abrir la pestaña: entra directo a la sala de gestión, sin intro.
- Borrar los datos del sitio (o el storage de la app): la próxima visita muestra la intro otra vez.
- "Saltar intro" cuenta como entrar: marca la visita igual que Ingresar.
- Cerrar la pestaña durante la intro sin pulsar Ingresar: la próxima vez se muestra de nuevo (la persona no llegó a entrar).

## Dónde se guarda (propuesta)

Un campo nuevo en el mismo dato de `casa-habitos:v1`, por ejemplo `introVista: true`.

- Así, borrar los datos borra la marca, sin lógica extra. Ninguna otra clave queda huérfana.
- Un usuario que entró pero todavía no declaró ningún hábito no vuelve a ver la intro: la marca ya existe.
- Es un cambio en el formato compartido (`casa-habitos:v1`, ver AGENTS "Debatir antes de cambiar"). Es compatible: el campo es opcional y los datos sin él se leen como "no vista". Hay que sumarlo a `datosVacios()` y a `interpretar()` en `datos/almacen.js`, que hoy descarta lo que no conoce.

Alternativa: una clave aparte (`casa-habitos:intro`). No toca el formato, pero si alguien borra solo `casa-habitos:v1` la intro no vuelve, y si se borra la marca sola reaparece con datos cargados. Se descarta por ser menos exacta.

## Cambios

1. `datos/almacen.js`: `introVista()` (lee el campo) y `marcarIntroVista()` (lo pone en `true` y guarda). Sigue la misma forma que el resto de la API del almacén.
2. `App.tsx`: al arrancar, si `almacen.introVista()` es `true`, renderiza `<Juego />` directo. Si no, muestra `<Entrada />`. Al pulsar **Ingresar** llama `marcarIntroVista()` antes de pasar a `<Juego />`.
3. `intro/Entrada.tsx`: sin cambios de texto ni escenas. Solo recibe el mismo `onIngresar`.
4. `Juego.tsx`: la Ayuda deja de abrirse sola en cada montaje. Propuesta: se abre solo en la primera entrada (misma marca), y el botón **Ayuda** de la sala de gestión sigue abriéndola cuando se quiera. Ver pregunta.
5. `?demo=1` (`datos/demo.js`): el seed de demo no pone la marca, así que la demo muestra la intro una vez por reset. Esto mantiene el guion de [06-demo](06-demo.md). Si el equipo prefiere saltarla en la demo, es una línea en el seed.

## Criterios de aceptación

- [ ] Primera visita (sin datos): se muestra la intro.
- [ ] Pulsar **Ingresar** o **Saltar intro** y recargar la página: entra directo a la sala de gestión, sin intro.
- [ ] Recargar la página varias veces no vuelve a mostrar la intro.
- [ ] Borrar los datos del sitio y recargar: la intro vuelve a mostrarse.
- [ ] Cerrar durante la intro sin pulsar Ingresar y volver: la intro se muestra de nuevo.
- [ ] Declarar, editar o borrar un hábito individual no vuelve a mostrar la intro.
- [ ] La Ayuda no se abre sola al recargar; el botón **Ayuda** la abre igual.
- [ ] Datos guardados sin el campo nuevo (versión anterior) se leen sin romper: la intro se muestra una vez y después queda marcada.
- [ ] Test de `almacen`: `introVista()` es `false` en storage vacío, pasa a `true` con `marcarIntroVista()` y sobrevive a recargar el almacén.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 17, "Intro y ayuda"**: cambia cuándo se ve la intro y la Ayuda (hoy: siempre al ingresar). El contenido y las escenas no cambian. Esta spec la reemplaza en ese punto.
- **Spec 09 / 01, formato de `casa-habitos:v1`**: suma un campo opcional. Hay que avisar al equipo porque el formato es compartido.
- **Spec 12, "reinicio"**: el reinicio de un hábito no toca la marca. Solo lo que borra los datos del sitio la quita.

## Preguntas

**Bloqueante:**
1. ¿Está bien guardar la marca dentro de `casa-habitos:v1` (cambio de formato compartido, opcional) en vez de una clave aparte? Propuesta: dentro del dato, porque borrar los datos la borra sola.

**No bloqueantes (propuesta, se confirma al implementar):**
- La Ayuda también solo en la primera entrada (propuesta: sí).
- La demo (`?demo=1`) muestra la intro (propuesta: sí).
