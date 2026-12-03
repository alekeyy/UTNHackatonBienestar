# Spec 16 — Ritmo del progreso — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.

## Problema

Con un solo día bueno, una habitación llega al estado 3 y gana el trofeo.

## Decidido

| Estado | Días cargados que hacen falta, como mínimo |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 7 |

Además hay que alcanzar el progreso de siempre: 40 % para el estado 2 y 80 % para el 3 (spec 10). Los días no tienen que ser seguidos: sin rachas.

## Propuesto, a confirmar

- El trofeo también pide 7 días cargados. Los trofeos ya ganados se conservan.
- Los días viejos siguen contando y el estado no vence (spec 05).

## Para revisar al refinar

- Hoy cuenta antes de terminar: cargar 0 cigarrillos a las 8 de la mañana ya mejora la habitación. Definir cuándo cuenta.
- Se pueden cargar 7 días pasados de una vez. Definir si está bien.

## Criterios de aceptación

- [ ] Con menos de 3 días la habitación no pasa del estado 1; con menos de 7, no pasa del 2.
- [ ] La demo sigue pasando de 1 a 2 y a 3 (probado en una copia del código: funciona).
- [ ] Se actualizan los tres tests que esperan un progreso más rápido: `guardarRegistro informa el cambio de estado para animar`, `el trofeo es permanente aunque se editen días` y `días sin dato no cuentan como malos`.
