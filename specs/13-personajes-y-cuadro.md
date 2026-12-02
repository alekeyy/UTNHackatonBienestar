# Spec 13 — Personajes, frases y cuadro de monitoreo

Prioridad: **P1**. Contexto: [10-cambios](10-cambios-grill-2026-12-02.md).

## Personaje

- Uno por habitación, distinto en cada una.
- Al interactuar (E o clic) abre un pop-up con una frase del **estado actual** y un botón "Otra".
- Las frases rotan en orden, sin repetir hasta pasar por las 10.

## Frases

10 por estado, 30 por hábito. Las escribe el dueño de cada hábito en `app/src/frases/<id>.js`:

```js
export default {
  personaje: { nombre: '...' },
  frases: {
    1: [
      { texto: () => 'Frase fija' },
      { texto: (d) => `Con ${d.promedioReciente} ...`, fuente: { nombre: '...', url: '...' } },
    ],
    2: [],
    3: [],
  },
}
```

- `d` es el resultado de `calcularEstado(id)`.
- Las frases de dinero o tiempo calculan desde los datos del usuario y **llevan fuente**.
- En estado 1 alientan; en estado 3 reconocen el camino. Sin culpa.
- **Fumar:** sin cifras alarmistas ni "minutos de vida perdidos". El pop-up muestra siempre un acceso a ayuda profesional (recurso oficial local, a buscar y citar).
- Si no llegan las 30, arrancar con 3 por estado.

## Cuadro de monitoreo

- En una pared de cada habitación; al interactuar se abre en grande.
- Barras de los últimos 7 días cargados, con su fecha.
- Líneas de referencia: promedio declarado y objetivo.
- Tres números: **declarado**, **cargado** (promedio de esos 7) y **objetivo**.
- Con menos de 3 días: "Cargá más días para ver tu curva".

## Criterios de aceptación

- [ ] Cada habitación tiene su personaje y las frases cambian según el estado.
- [ ] El cuadro refleja lo guardado en localStorage.
- [ ] Toda frase con cifras tiene fuente.
