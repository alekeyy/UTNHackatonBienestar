# Spec 30 — Fuentes de las citas — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.

Prioridad: **P1**. Viene de la [spec 13](done/13-personajes-y-citas.md): es la parte que no se hizo.

## Problema

La spec 13 pedía que toda frase con cifras tuviera fuente. Hoy falta en algunas:

| Citas | Qué dicen | Qué falta |
|---|---|---|
| Fumar, dinero (2 citas) | Cuánto se gasta o se ahorra, con un atado a US$7 | Dicen "precio estimado", sin link ni fecha |
| Pantalla, tiempo (2 citas) | Cuántas películas o días enteros son esas horas | No dicen cómo se calcula |

Las de Sueño que comparan con lo recomendado ya tienen fuente y link.

## Propuesto

- **Dinero:** un precio con fuente, link y fecha. Reemplaza al estimado.
- **Tiempo:** la cita dice su cálculo en el mismo lugar donde va la fuente. Por ejemplo: "Cálculo: una película dura 2 h".
- **Las que solo muestran los datos de la persona** no llevan fuente: el dato es suyo.

## Criterios de aceptación

- [ ] Toda cita de dinero muestra su fuente con link y fecha.
- [ ] Toda cita que convierte horas en otra cosa dice cómo se calcula.
- [ ] Un test revisa que esas citas tengan `fuente`.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Pregunta bloqueante

1. El equipo acordó US$7 por atado (spec 16 de `done/`). ¿Se busca una fuente para ese precio o se cambia por uno que ya la tenga?
