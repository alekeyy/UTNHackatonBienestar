# Spec 13 — Personajes y citas — IMPLEMENTADA

> **Estado: implementada** en `dev`. Esta spec se reescribió para contar lo que quedó hecho.
> Lo que faltaba sigue en otras dos: el cuadro en la [19](../19-cuadro-de-monitoreo.md) y las fuentes en la [30](../30-fuentes-de-las-citas.md).

El detalle de cada personaje y de cada cita está en la [spec 16](16-contenido-de-habitaciones.md).

## Personaje

- Uno por habitación: Fénix en Fumar, Narciso en Pantalla y Morfeo en Sueño.
- Su postura cambia con el estado de la habitación.

## Citas

- Al acercarse, el personaje dice una cita sin apretar nada. Con E o clic dice otra. Al alejarse, se calla.
- La cita sale al azar y nunca se repite dos veces seguidas.
- Hay 10 por habitación, en `app/src/frases/<id>.js`. Se calculan con los datos de la persona (`datos/citas.js`).
- Cada cita puede tener una condición: si no se cumple, no se muestra. Quien no mejoró no ve las de mejora.
- Sin culpa. En Fumar no hay cifras alarmistas y siempre se ve la línea gratuita de ayuda: 0800-999-3040.

## Qué cambió de la idea original

| Antes | Ahora |
|---|---|
| 10 frases por estado (30 por hábito) | 10 por habitación, elegidas según los datos |
| Rotan en orden | Salen al azar |
| Botón "Otra" | E o clic |
| Cuadro de monitoreo | Pasó a la spec 19 |
| Toda frase con cifras tiene fuente | Solo algunas la tienen. El resto pasó a la spec 30 |

## Criterios de aceptación

- [x] Cada habitación tiene su personaje.
- [x] Cada habitación tiene 10 citas, y las que se muestran dependen de los datos.
- [x] Nunca sale la misma cita dos veces seguidas, si hay más de una.
- [x] Fumar muestra siempre la ayuda profesional.
