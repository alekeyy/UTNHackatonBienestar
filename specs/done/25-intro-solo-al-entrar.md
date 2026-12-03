# Spec 25 — La intro solo se ve al entrar por primera vez

> **IMPLEMENTADA** en [PR #7](https://github.com/alekeyy/UTNHackatonBienestar/pull/7) (mergeada en `dev`, commit `e22e6c8`). Lo que quedó distinto de la propuesta original está marcado con **(implementado)** abajo.

Prioridad: **P1** (en la demo, un refresh vuelve a mostrar la intro y corta el flujo).

## Problema

Hoy `App` arranca siempre en la intro (`App.tsx`: `useState(false)`). Cada recarga de la página vuelve a mostrar las cuatro pantallas, y la Ayuda (`Juego.tsx`: `useState(true)`) se abre también en cada recarga.

## Regla

La intro se muestra **solo si la persona no entró antes** en este navegador. "Entró antes" se marca al pulsar **Ingresar** (o al llegar a esa pantalla). Se vuelve a mostrar solo si se borraron los datos del sitio.

- Recargar la página, cerrar y volver a abrir la pestaña: entra directo a la sala de gestión, sin intro.
- Borrar los datos del sitio (o el storage de la app): la próxima visita muestra la intro otra vez.
- "Saltar intro" solo lleva a la última pantalla ("¿Cuento con vos?"); no cuenta como entrar. La marca se pone con **Ingresar** (**(implementado)**: la propuesta decía que también contaba).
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
5. `?demo=1` (`datos/demo.js`): el seed de demo no pone la marca, así que la demo muestra la intro una vez por reset. Esto mantiene el guion de [06-demo](../06-demo.md). Si el equipo prefiere saltarla en la demo, es una línea en el seed.

## Criterios de aceptación

- [ ] Primera visita (sin datos): se muestra la intro.
- [x] Pulsar **Ingresar** y recargar la página: entra directo a la sala de gestión, sin intro. (**(implementado)**: "Saltar intro" no cuenta como entrar; ver arriba.)
- [x] Recargar la página varias veces no vuelve a mostrar la intro.
- [ ] Borrar los datos del sitio y recargar: la intro vuelve a mostrarse. (Cubierto por el test de storage vacío; no probado en el navegador.)
- [ ] Cerrar durante la intro sin pulsar Ingresar y volver: la intro se muestra de nuevo. (No probado en el navegador.)
- [ ] Declarar, editar o borrar un hábito individual no vuelve a mostrar la intro. (No probado en el navegador.)
- [ ] La Ayuda no se abre sola al recargar; el botón **Ayuda** la abre igual. (No probado en el navegador.)
- [x] Datos guardados sin el campo nuevo (versión anterior) se leen sin romper: la intro se muestra una vez y después queda marcada.
- [x] Test de `almacen`: `introVista()` es `false` en storage vacío, pasa a `true` con `marcarIntroVista()` y sobrevive a recargar el almacén.
- [x] `npm run build`, `npm run lint` y `npm test` pasan desde `app/` (lint: 4 avisos preexistentes en archivos no tocados).

## Conflictos con specs anteriores

- **Spec 17, "Intro y ayuda"**: cambia cuándo se ve la intro y la Ayuda (hoy: siempre al ingresar). El contenido y las escenas no cambian. Esta spec la reemplaza en ese punto.
- **Spec 09 / 01, formato de `casa-habitos:v1`**: suma un campo opcional. Hay que avisar al equipo porque el formato es compartido.
- **Spec 12, "reinicio"**: el reinicio de un hábito no toca la marca. Solo lo que borra los datos del sitio la quita.

## Preguntas (resueltas)

- **Bloqueante, resuelta:** la marca va dentro de `casa-habitos:v1` (campo opcional). Elegida por quien tomó la spec; el cambio de formato ya fue avisado al equipo.
- La Ayuda solo en la primera entrada: **implementado**.
- La demo (`?demo=1`) muestra la intro: **implementado** (el seed no pone la marca).
