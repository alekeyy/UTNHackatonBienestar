# Spec 27 — Entrar y volver caminando, con resalte y fundido — IMPLEMENTADA

> **Estado: implementada** (PR #9, rama `spec/entrar-caminando`).

Prioridad: **P1** (es la forma más natural de moverse, y hoy falta la señal de que se puede entrar).

## Problema

- Desde la sala de gestión se entra a una habitación con clic (spec 20) o desde la computadora. Caminando hacia ella no pasa nada.
- Al pasar el mouse sobre una habitación solo cambia el cursor: la habitación no responde.
- Dentro de una habitación no se puede volver caminando.
- Al viajar, la persona desaparece de golpe.

## Regla

En la sala de gestión, cada habitación **abierta** tiene una **zona de entrada**: el punto del borde de la plataforma más cercano a ella. Al acercarse a esa zona:

1. **Se acerca** (a menos de 1,2 m): la habitación se **resalta**. Es el aviso de que está por entrar.
2. **Llega** (a menos de 0,45 m): la cámara viaja sola. Es el mismo viaje que el clic (spec 20).

No hay tecla ni píldora: `E` es solo para la computadora y las interacciones. Se viaja **al entrar** a la zona, no por estar parado en ella: si algo se abre o termina mientras la persona ya está ahí, no viaja hasta que salga y vuelva a entrar.

| Situación | Qué pasa |
|---|---|
| A menos de 1,2 m, habitación abierta | Resalte |
| A menos de 0,45 m, habitación abierta | Viaja |
| Mouse sobre una habitación abierta | Resalte y cursor de mano. Clic: viaja (spec 20) |
| Habitación **cerrada** | Nada, ni de cerca ni con el mouse |
| Pop-up o Ayuda abiertos, o cámara viajando | Nada. Si había un resalte, se apaga |
| Cerca de la computadora y de una zona a la vez | Se ven las dos señales. `E` solo usa la computadora |
| Cerca de una habitación y mouse sobre otra | Se resaltan las dos. El clic va a la señalada |
| Dentro de una habitación | Vale la zona de salida (ver "Volver caminando") |

## Zonas de entrada

El punto no se escribe a mano: es la posición de la habitación llevada al borde caminable.

| Habitación | Punto (x, z) | Dónde queda |
|---|---|---|
| Fumar | (−2,72, −2,72) | Esquina |
| Pantalla (`celular`) | (2,72, −2,72) | Esquina |
| Sueño | (−0,94, 2,72) | Mitad de un borde: la habitación está frente al borde, no a una esquina |

Las zonas no se pisan entre sí y la persona siempre aparece fuera de todas.

## Resalte: luz y movimiento

Uno solo, igual para cercanía y mouse:

- **Luz:** el piso se aclara (12 puntos de luminosidad sobre su color; una habitación abierta ya se ve con su color desde la sala de gestión), y los lados de `losaLejos*` a `losa*`. Son colores que ya existen. No es una luz 3D: estos materiales no reaccionan a la luz.
- **Movimiento:** la losa y sus bloques grises suben juntos 0,35 m (medida local) y se quedan arriba. Es el gesto del botón *Volver*, que ya sube con el mouse.
- Entra y sale suave, con `useColor` y `amortiguar`. Sin parpadeo ni repetición.
- Con `prefers-reduced-motion`: solo el color, sin subir.
- El **área de clic no sube**: si subiera, el mouse en el borde de abajo la perdería y el resalte temblaría.

## Volver caminando

Cada habitación tiene una **zona de salida** en la esquina que mira a la sala de gestión. Se calcula con la posición de la habitación:

| Habitación | Esquina en la pantalla | Punto (x, z) |
|---|---|---|
| Fumar | Abajo | (2,72, 2,72) |
| Pantalla | Izquierda | (−2,72, 2,72) |
| Sueño | Derecha | (2,72, −2,72) |

Al entrar, la persona aparece frente a su baldosa, a 1,5 m hacia el centro. Para dejar libre la esquina se mueven dos plantas: en Pantalla (estado 3) pasa a la esquina de abajo, y en Sueño se corre hacia el centro de la pared.

- **Marca:** una baldosa en esa esquina, de color `acento`: es el que se distingue sobre los tres pisos.
- **A menos de 1,2 m:** la baldosa se aclara al color `tela` y sube un poco. Con `prefers-reduced-motion`, solo cambia el color.
- **A menos de 0,45 m:** vuelve sola a la sala de gestión, con el mismo viaje que Esc.
- Vale la misma regla de "al entrar a la zona". Con un pop-up abierto o la cámara viajando, nada.
- **Dónde aparece:** frente a la entrada por la que se va a esa habitación, a 1,5 m hacia el centro. Queda fuera de todas las zonas, así que no vuelve a viajar. Vale también para Esc y el botón *Sala de gestión*.
- Al cargar la app, la persona aparece donde hoy.
- **Tecla que viene apretada del viaje:** no mueve a la persona hasta soltarla. Si no, podría volver enseguida sin querer.
- El pie dice "acercate a la baldosa para volver".

## Fundido de la persona

En todo viaje que cambia de lugar (caminando, con clic, desde la computadora, o con Esc):

1. La persona y su sombra se desvanecen en 0,4 s donde están, mientras sale la cámara.
2. A mitad del viaje cambia de lugar, como hoy, y aparece en 0,4 s.

Es un cambio de transparencia, sin movimiento: también vale con `prefers-reduced-motion`. No cambia la duración del viaje. Cuando la cámara solo va a mostrar un cambio y vuelve (spec 10), la persona no se desvanece.

## Cómo se hace (propuesta)

Sin dependencias, colores ni campos nuevos en `Sala`.

1. `mundo/movimiento.ts`: dos funciones puras, `puntoDeEntrada(pos)` (usa `recortar`, que ya existe) y `zonaCercana(x, z, zonas)`, que dice de qué habitación está cerca y si ya llegó.
2. `mundo/Persona.tsx`: recibe las zonas y avisa cuando cambia la cercana o cuando llega a una. No sabe de habitaciones abiertas.
3. `mundo/Mundo.tsx`: pasa las zonas solo en la sala de gestión y resalta o viaja si `puedeElegirHabitacion` lo permite.
4. `mundo/Habitacion.tsx` y `mundo/Plataforma.tsx`: dibujan el resalte y avisan cuando el mouse entra o sale.
5. `Juego.tsx`: el pie suma "Acercate a una habitación para entrar" en la sala de gestión, si hay alguna abierta.

6. Volver: la zona de salida usa la misma `zonaCercana`. `puntoDeRegreso` e `inicioEn` son funciones puras con test. `Juego.tsx` recuerda la última habitación visitada.
7. Fundido: `Persona` recibe si está saliendo y cambia la opacidad de sus materiales. `Caja` no cambia.

**A quién afecta:** los archivos de `mundo/` son compartidos por las tres habitaciones (spec 18). Revisar en equipo. En las carpetas de Pantalla y Sueño solo se mueve una planta.

## Criterios de aceptación

- [ ] Al acercarse a la zona de una habitación abierta, se resalta. Al alejarse sin llegar, el resalte se va y no viaja.
- [ ] Al llegar al punto, viaja sola a esa habitación, con el mismo viaje que el clic.
- [ ] Al volver con *Sala de gestión* o Esc, no viaja de nuevo.
- [ ] Si una habitación se abre con la persona parada en su zona, no viaja hasta que salga y vuelva a entrar.
- [ ] El mouse sobre una habitación abierta la resalta; al salir vuelve a su aspecto normal, sin temblar en los bordes.
- [ ] Una habitación cerrada no se resalta ni hace viajar.
- [ ] Al abrir un pop-up o viajar, el resalte se apaga.
- [ ] `E` no lleva a ninguna habitación. La computadora se sigue usando con `E` y con clic.
- [ ] Dentro de una habitación, la cita se sigue leyendo con `E` y con clic.
- [ ] La baldosa está abajo en Fumar, a la izquierda en Pantalla y a la derecha en Sueño, y ningún objeto la tapa en ningún estado.
- [ ] En cada habitación, la baldosa se ve y responde al acercarse. Al llegar, se vuelve a la sala de gestión.
- [ ] Al volver, la persona aparece frente a la entrada de esa habitación y no viaja de nuevo, ni manteniendo apretada la tecla con la que salió.
- [ ] Al entrar y al volver, la persona se desvanece y aparece suave, sin corte.
- [ ] Con `prefers-reduced-motion`, cambia el color y no hay movimiento.
- [ ] Tests: `puntoDeEntrada` da los tres puntos de la tabla; `zonaCercana` distingue lejos, cerca y llegó; el punto donde aparece la persona queda fuera de toda zona; `puntoDeRegreso` también, y sin chocar con la computadora.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Qué queda fuera

- Puentes o caminar hasta la habitación.
- Marcas en el piso de la sala de gestión.
- Elegir una habitación con Tab, y sonido al resaltar.

## Conflictos con specs anteriores

- **Spec 20, "Solo se elige por clic"**: esta spec la reemplaza. Se suma caminar. Sigue sin haber tecla. Su fila de mouse suma el resalte.
- **Spec 15, "Viaje a una habitación"**: suma otra forma de viajar. *Ir a la habitación* en la computadora queda igual. Suma otra forma de volver; *Sala de gestión* y Esc siguen.

## Preguntas (resueltas)

1. **Cómo se entra:** solo con acercarse lo suficiente. `E` queda para la computadora y las interacciones.
