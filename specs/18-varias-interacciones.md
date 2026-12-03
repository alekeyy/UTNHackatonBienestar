# Spec 18 — Varias interacciones por habitación — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.

## Problema

Cada lugar admite un solo objeto interactivo (`interactivo(lugar)` en `mundo/salas.ts`): la computadora o la planta. El cuadro, el personaje y el trofeo también necesitan uno.

## Propuesto

- Cada lugar tiene una lista de objetos interactivos.
- La tecla E usa el más cercano que esté al alcance, y la píldora dice qué hace.
- Un clic en un objeto camina hasta él y lo usa, como hoy.

## Criterios de aceptación

- [ ] La computadora y las citas funcionan igual que hoy.
- [ ] Con dos objetos cerca, E usa el más cercano.
- [ ] Un test comprueba que se puede llegar a cada objeto en los tres estados.

## Para revisar al refinar

- Dónde va cada objeto en cada habitación.
- Es requisito de la spec 19 (cuadro).
