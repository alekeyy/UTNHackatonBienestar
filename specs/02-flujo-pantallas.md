# Spec 02 — Flujo y pantallas

> **Actualizado (2026-12-02):** ver [spec 10](10-cambios-grill-2026-12-02.md) y las specs 11 y 12, que mandan donde haya contradicción.

Prioridades: pasillo y carga **P0**, curva y resumen **P1**, onboarding **P2**. Fuente: [diseño original](00-diseno-original.md) § Flujo.

Stack: web con Three.js. Persistencia: localStorage (ver [01-modulo-datos](01-modulo-datos.md)). Sin login.

## 1. Onboarding (P2)

1. Elegir hábito (sueño, celular, fumar). Se puede repetir para los otros después.
2. Definir **punto de partida** y **meta** (distintos entre sí; validar).
3. Cargar días pasados (opcional, retroactivo).
4. Fin → pasillo.

En la demo se menciona o se muestra grabado; si no llega, se usa el seed.

## 2. Sala personal / pasillo (P0)

- Pasillo 3D con 3 puertas, una por hábito.
- Puerta sin datos: **cerrada**, con cartel "cargá tu primer día" (click → carga o onboarding de ese hábito).
- Puerta con datos: abierta; click → entra a la habitación.
- **Resumen mínimo** (P1): por puerta, el estado (1/2/3) con algún indicador visual (luz/color sobre el marco). Sin rachas.
- Acceso a la galería (P2).

## 3. Habitación (P0)

- Escena con el estado visual 1/2/3 ([03-habitaciones](03-habitaciones.md)).
- Botón **"Cargar día"**: selector de fecha (hoy por defecto, sin futuro) + valor. Si el día ya existe, precarga el valor y lo edita.
- Al guardar: se recalcula el estado; si cambia, se dispara la **transición animada**.
- **Curva + tendencia** (P1): gráfico de los días cargados y flecha/etiqueta de tendencia. Con < 3 días: "cargá más días para ver tu curva".
- **Cita con personaje** (P1): ver [04-citas](04-citas.md).
- **Trofeo** visible si se obtuvo (P1, [05-retencion](05-retencion.md)).
- Volver al pasillo.

## Criterio de aceptación

- Desde el pasillo se entra a las 3 habitaciones y se vuelve.
- Cargar varios días pasados en una habitación en estado 1 produce la transición animada visible a 2 o 3.
- Recargar la página conserva todo.
