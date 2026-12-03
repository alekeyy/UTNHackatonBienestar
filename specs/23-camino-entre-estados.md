# Spec 23 — Camino entre estados: objetos por habitación — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - Son tres habitaciones y las plantas sí cambian.
> - El ejemplo de Fumar no cumple la regla de 3 objetos por estado.
> - Hay objetos que no existen todavía (ventana y otros).
> - Falta la idea original: mesa en el centro de la habitación con los cigarrillos encima.

Prioridad: **P1**.

## Qué problema resuelve

Hoy cada habitación tiene una lista de objetos con su escala por estado (`escala: { 1: 1, 2: 0, 3: 0 }`). No hay un número fijo ni una regla de qué cambia entre un estado y otro. Algunas habitaciones tienen muchos objetos y otras pocos, y no siempre se nota el paso de 1 a 2 o de 2 a 3.

## Regla propuesta

**Cada habitación tiene 3 puntos de cambio.** En cada punto hay un objeto por estado: uno de problema (estado 1), uno de transición (estado 2) y uno de logro (estado 3). En cada estado se ven exactamente **3 objetos de cambio**, uno por punto.

| Estado | Visibles de cambio | Ejemplo Fumar, punto "mesa" |
|---|---|---|
| 1 | 3 de problema | cenicero lleno de colillas |
| 2 | 3 de transición | cenicero vacío |
| 3 | 3 de logro | taza de té |

Además:
- Los **muebles fijos** (mesa, sillón, cama, escritorio) no cambian. Son siempre visibles.
- Las **plantas** son fijas en las cuatro habitaciones, como hoy: dan continuidad entre estados.
- El **humo** sigue su regla de `salas.ts` (más en 1, menos en 2, nada en 3).

Total por habitación: 3 puntos × 3 estados = **9 objetos de cambio** definidos, 3 visibles a la vez.

## Ejemplo: Fumar

| Punto | Estado 1 | Estado 2 | Estado 3 |
|---|---|---|---|
| Mesa del centro | cenicero lleno, cigarrillos sueltos | cenicero vacío | taza de té |
| Estante o mesita | atados de cigarrillos | libro abierto | libro cerrado |
| Ventana o pared | humo (nube) | — (sin humo) | ventana abierta |

Así el paso 1 → 3 se ve en la mesa del centro: lo que contaminaba se reemplaza por lo que la cuida.

## Cómo se recorre el camino

- Cuando cambia el estado, los objetos salen y entran con la animación que ya existe (`Aparece`). No hace falta un sistema nuevo.
- Mientras la cámara viaja, la habitación ya muestra el estado nuevo (la transición de la spec 10 no cambia).

## Criterios de aceptación

- [ ] Cada habitación tiene 3 puntos de cambio con un objeto por estado.
- [ ] En cada estado hay exactamente 3 objetos de cambio visibles; los muebles fijos y las plantas no cuentan.
- [ ] Un test cuenta, para cada habitación y estado, los objetos de cambio visibles (deben ser 3) y comprueba que ningún punto muestra el mismo objeto en estado 1 y en estado 3.
- [ ] El paso de 1 a 2 y de 2 a 3 se nota en la pantalla sin leer textos.
- [ ] Las cuatro habitaciones (sueño, fumar, pantalla, sala de gestión) cumplen la regla. La sala de gestión no cambia de estado y queda fuera del conteo.
- [ ] `npm run build`, `npm run lint` y `npm test` pasan desde `app/`.

## Conflictos con specs anteriores

- **Spec 03 y 10**: "3 estados visuales" y "la cámara viaja y muestra la transición". Esta spec fija cuántos objetos cambian; el viaje no cambia.
- **Spec 15, "Objetos 3D"**: "bloques nuevos de pocas cajas". Esta spec sigue esa regla: son objetos existentes de `OBJETOS`.

## Pregunta bloqueante

1. ¿3 puntos de cambio por habitación (propuesta) alcanza, o cada habitación necesita más para que la mesa, el estante y la pared se sientan distintos?
