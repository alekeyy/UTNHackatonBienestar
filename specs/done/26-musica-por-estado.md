# Spec 26 — Música que sigue el estado, con botón de silencio — IMPLEMENTADA

> **Estado: implementada** (PR #8, rama `spec/musica-por-estado`).

Prioridad: **P2** (suma clima a la demo; se corta si falta tiempo).

## Problema

La casa no tiene sonido. El cambio de estado de una habitación se ve, pero no se siente. Hay una prueba de concepto ([demo con sonido](https://claude.ai/artifact/ERBL38czwpLe36GWJsuK6y)) con un loop de piano mínimo que acelera y se aclara a medida que sube el estado.

## Regla

Suena **un solo loop de piano mínimo**, de 4 compases, que se repite. Lo que suena depende del **estado** de donde está la cámara:

| Estado | Tempo | Armonía | Ritmo | Sonido |
|---|---|---|---|---|
| 1 | 70 BPM | menor: Am(add9) – Fmaj7 – Dm7 – E7 | acordes de redonda y una nota de melodía por compás | filtro oscuro, mucha reverb, sin bajo |
| 2 | 85 BPM | suspendida: Csus2 – Am7 – Fmaj7 – Gsus4 | arpegio en negras | más brillo, bajo suave en el tiempo 1 |
| 3 | 100 BPM | mayor: Cmaj7 – G/B – Am7 – F | arpegio en corcheas y bajo sincopado | filtro abierto, menos reverb, bajo completo |

- **Sin culpa:** el estado 1 suena tranquilo y pensativo, no amenazante ni triste de más. Sin sonidos de error ni alarmas.
- **Sala de gestión y habitación cerrada:** suena el estado 2, que es neutro.
- **Cambio de estado:** el tempo, el filtro y la reverb se deslizan en 3 segundos. Las notas cambian en la próxima línea de compás, nunca a mitad de frase.
- **Transición de la spec 10:** la música sigue a la habitación que se ve (`salas[foco].estado`). Mientras la habitación está retenida, suena el estado anterior, y cambia cuando la habitación cambia. No hace falta lógica nueva.
- **Debug (`?debug=1`):** forzar un estado con `SelectorEstado` también cambia la música.

## Silencio

- Un **botón de silencio** siempre visible, en una esquina, con ícono de parlante (sonando o tachado). También en la intro.
- **Tecla `M`**: silencia o vuelve a activar el sonido. No actúa mientras se escribe en un campo (pop-up de la computadora).
- **Silenciar no frena el loop:** el volumen baja a 0 en 0,3 s. Al volver a activarlo, sigue a tiempo.
- **Se recuerda:** quien silenció una vez sigue en silencio en la próxima visita. En ese caso no se crea el audio hasta que lo active. Se guarda en la clave `casa-habitos:silencio`.
- Accesible: `aria-pressed`, `aria-label` "Silenciar música" / "Activar música", foco visible, objetivo de 44 px.

## Arranque

Los navegadores bloquean el audio hasta el primer gesto de la persona. La música arranca con el **primer clic o tecla** dentro de la app (en la práctica, en la intro o al pulsar **Ingresar**), salvo que esté en silencio.

## Cómo se hace (propuesta)

**Sin dependencias nuevas.** La prueba de concepto usa Tone.js. Acá se usa la **Web Audio API** del navegador (AGENTS: "usar la plataforma"; "sin red"). Para un loop así alcanza: osciladores con envolvente, un filtro pasa-bajos, una reverb con impulso generado y un programador de notas con anticipación.

Archivos (carpeta nueva `musica/`, aprobada):

1. `musica/patrones.js`: datos y cálculo puros, sin audio ni React.
   - `MUSICA_POR_ESTADO`: la tabla de arriba (tempo, acordes, pasos del arpegio y del bajo, filtro, reverb).
   - `armarPatron(estado)`: devuelve las notas de los 4 compases (64 semicorcheas): paso, duración, notas, capa (acordes, arpegio, bajo).
   - `estadoMusical(lugar, sala)`: qué estado suena según dónde está la cámara (gestión o cerrada → 2).
2. `musica/motor.ts`: Web Audio. `crearMotorMusical()` con `arrancar()`, `cambiarEstado(estado)`, `silenciar(bool)`. Programa las notas de `armarPatron` y desliza tempo, filtro y reverb.
3. `ui/Silencio.tsx`: el botón. Lee y guarda la preferencia.
4. `Juego.tsx` y `App.tsx`: conectan. Llaman a `cambiarEstado(estadoMusical(...))` cuando cambia el foco o el estado, y muestran `<Silencio />`.

## Criterios de aceptación

- [ ] Al entrar, suena el loop (salvo silencio guardado). En la sala de gestión suena el estado 2.
- [ ] Al viajar a una habitación en estado 1, 2 o 3, el tempo pasa a 70, 85 o 100 BPM en unos 3 s, y la armonía cambia en el compás siguiente.
- [ ] En la transición de la spec 10, la música cambia cuando cambia la habitación, no antes.
- [ ] El botón y la tecla `M` silencian y vuelven a activar el sonido sin cortar el loop. `M` no actúa al escribir en un campo.
- [ ] Silenciar, recargar la página: sigue en silencio y no suena nada.
- [ ] Sin red, la música funciona igual (no carga nada de afuera).
- [ ] Tests de `patrones.js`: cada estado arma 64 pasos con su tempo; la cantidad de notas crece de 1 a 3; el estado 1 no tiene bajo; gestión y habitación cerrada dan estado 2.
- [ ] Test de la preferencia de silencio: por defecto sonando; guardada, sobrevive a recargar.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Qué queda fuera

- Efectos de sonido (pasos, clics, carga de un día).
- Música distinta por habitación: las tres usan el mismo loop; cambia solo por estado.
- Control de volumen: solo sonando o en silencio.

## Conflictos con specs anteriores

- **Spec 10 / 03, transición de estados:** no cambia. La música solo la acompaña.
- **Spec 25, `casa-habitos:v1`:** no cambia. El silencio va en una clave aparte.

## Preguntas (resueltas)

1. **Carpeta nueva `musica/`:** aprobada. `musica/patrones.js` y `musica/motor.ts`; el botón va en `ui/Silencio.tsx`.
2. **Dónde se guarda el silencio:** clave aparte, `casa-habitos:silencio`. No toca el formato compartido `casa-habitos:v1`.
3. **Sala de gestión y habitación cerrada:** suenan en estado 2 (neutro).
4. **Por defecto:** sonando, a volumen bajo.
