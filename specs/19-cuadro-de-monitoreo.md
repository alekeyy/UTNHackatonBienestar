# Spec 19 — Cuadro de monitoreo (T8) — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - Las preguntas 1, 3 y 4 ya las responde la spec 13.
> - Son los últimos 7 días cargados: no hay huecos que dibujar.
> - Depende de la spec 18.

Prioridad: **P1**. Tarea: **T8** de la spec 14 (depende de T1 y T3, ya hechos). Contexto: specs 10, 13 y 15.

## Qué es

Un cuadro en la pared de cada habitación con el monitoreo de ese hábito. Hoy no hay gráfico: salió de la computadora (spec 15, "Pendiente").

## Contenido

- Barras de los **últimos 7 días cargados** (no calendario: días sin dato no se dibujan como 0), cada una con su fecha corta.
- Líneas de referencia: **promedio declarado** y **objetivo**.
- Tres números: **declarado**, **cargado** (promedio de esos 7 días) y **objetivo**.
- Con menos de 3 días cargados: "Cargá más días para ver tu curva" (en lugar del gráfico).
- Al interactuar con el cuadro (E o clic), se abre en grande. Cerrar con Esc o el botón volver.

## Datos

- Sale solo de `almacen` (`datos/almacen.js`), vía `useHabitos`. No calcula nada nuevo: usa `evaluarHabito` y los registros guardados.
- No se guarda nada nuevo en localStorage.
- Gráfico en `ui/` (o `mundo/` si va en 3D sobre la pared); el cálculo de las barras es una función pura en `datos/` con test.

## Dónde

- Un cuadro por habitación, en la pared del fondo (a definir con la vista isométrica).
- Visible desde la habitación; en la sala de gestión no hay cuadro.

## Estados

- Sin registros (habitación cerrada): el cuadro no aparece.
- Con 1 o 2 días: mensaje de "cargá más días".
- Con 3 a 7 días: barras de los que hay, sin rellenar el resto.

## Criterios de aceptación

- [ ] Cada habitación abierta tiene su cuadro con las barras de sus últimos 7 días cargados.
- [ ] Los tres números (declarado, cargado, objetivo) coinciden con lo guardado en localStorage.
- [ ] Con menos de 3 días se muestra el mensaje y no el gráfico.
- [ ] Días sin dato no se dibujan como 0 ni cuentan como malos.
- [ ] Recargar la página muestra el mismo cuadro.
- [ ] El cálculo de las barras tiene al menos un test en `app/tests/`.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Preguntas para el equipo

1. ¿El cuadro va en la pared (3D, en la habitación) o es un panel que se abre desde la computadora? Spec 13 dice pared; spec 15 saca el gráfico de la computadora. Propongo pared.
2. ¿Los días sin dato dentro de los 7 se muestran como hueco o se omiten y se estira el gráfico? Propongo hueco, para que se vea que el día no se cargó.
3. ¿Las líneas de referencia (declarado y objetivo) van en el gráfico o solo en los números? Propongo ambas.
4. Pendiente de la spec 10 (supuesto 3): ¿el cuadro muestra exactamente esos tres números o agregamos el progreso en %? Propongo no agregar el %: sería una métrica nueva.
5. ¿Es T8 lo próximo, o prefieren T9 (personajes y pop-up) primero? T8 es el que sigue en el plan.

## Fuera de alcance

Personajes y pop-up de frases (T9), las 30 frases (T10), trofeo (T11) y galería (T12).
