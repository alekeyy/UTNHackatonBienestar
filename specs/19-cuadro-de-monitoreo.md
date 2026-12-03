# Spec 19 — Cuadro de monitoreo (T8) — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - Depende de la spec 18.

Prioridad: **P1**. Tarea: **T8** de la spec 14 (depende de T1 y T3, ya hechos). Contexto: specs 10 y 15. Viene de la [spec 13](done/13-personajes-y-citas.md): es la parte que no se hizo.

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

## Preguntas (resueltas por la spec 13)

1. **Dónde va:** en la pared de cada habitación.
2. **Huecos:** no hay. Son los últimos 7 días cargados, no los últimos 7 del calendario.
3. **Líneas:** el promedio declarado y el objetivo van en el gráfico.
4. **Números:** declarado, cargado y objetivo. Sin porcentaje.

## Fuera de alcance

Trofeo (T11) y galería (T12).
