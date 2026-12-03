# Spec 04 — Citas con personaje

> **Actualizado (2026-12-02):** ver [spec 10](10-cambios-grill-2026-12-02.md) y la spec 13, que mandan donde haya contradicción.

Prioridad: **P1** (versión mínima). Fuente: [diseño original](00-diseno-original.md) § Citas.

Un personaje generado con IA entrega una **tarjeta** calculada con los datos del usuario.

## Contenido de la tarjeta

Tres tipos de conversión:
1. **Dinero** (ej. dinero gastado/ahorrado en cigarrillos).
2. **Tiempo** (ej. horas de pantalla acumuladas o recuperadas).
3. **Actividades alternativas** (ej. "con ese tiempo podrías haber leído N libros").

Reglas:
- Solo conversiones **verificables**, cada una con su **fuente citada** en la tarjeta.
- Fumar: **no** usar cifras discutidas como "minutos de vida perdidos".
- El tono acompaña al estado: en estado 1 alienta, en estado 3 reconoce el camino.

## Config por hábito (la aporta cada dueño)

```js
// citas/fumar.js
export default {
  personaje: { nombre: '...', imagen: 'assets/personaje.png' },
  conversiones: [
    {
      id: 'dinero',
      calcular: (registros, config) => /* número */,
      texto: (n) => `...${n}...`,
      fuente: { nombre: '...', url: '...' }
    }
  ]
}
```

El módulo compartido elige qué cita mostrar y le pasa los datos; el dueño solo escribe textos, fórmulas y fuentes.

## Pendientes (por dueño)

- [ ] S: conversiones de sueño + fuentes.
- [ ] Ce: conversiones de celular + fuentes.
- [ ] F: conversiones de fumar + fuentes (precio de referencia del atado con fecha y fuente).
- [ ] Generar el personaje con IA (uno compartido para las 3 habitaciones).

## Criterio de aceptación

- Cada habitación muestra al menos una tarjeta con un número calculado desde los datos reales y su fuente.
