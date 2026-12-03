# Spec 12 — Computadora, carga y persistencia — IMPLEMENTADA

> **Estado: implementada** en `dev`. **Qué quedó distinto:** se sumaron los objetivos recomendados ([spec 15](15-navegacion-y-recomendaciones.md)) y el día ya cargado ([spec 21](21-dia-cargado-y-navegacion.md)).

Prioridad: **P0**. Contexto: [10-cambios](../10-cambios-grill-2026-12-02.md).

## Flujo del pop-up

1. "¿Qué hábito querés tratar?": tres tarjetas (Fumar, Pantalla, Sueño).
2. **Sin declarar:** promedio actual y objetivo, y una confirmación que avisa que no se pueden cambiar.
3. **Declarado:** carga diaria (fecha y valor), con el declarado y el objetivo en solo lectura y el botón **Reiniciar hábito**.

## Declaración

| Hábito | Valores | Regla |
|---|---|---|
| `fumar` | enteros de 0 a 100 | objetivo < promedio |
| `celular` | horas de 0 a 24 | objetivo < promedio |
| `sueno` | horas de 0 a 24 | objetivo > promedio |

Si no se cumple, no se guarda y se muestra el motivo.

## Carga diaria

- Un número por día; volver a cargar un día lo edita.
- Fechas pasadas sin límite; no se acepta el futuro.

## Reiniciar hábito

Pide confirmación y borra declaración, registros y trofeo de ese hábito. La habitación vuelve a estar cerrada.

## Persistencia

Base: módulo `src/datos/` de la rama `claude/determined-lovelace-p8wk3x`, movido a `app/src/datos/` como dice la [spec 09](09-persistencia-y-estado.md) §1 a §3.

- Clave `casa-habitos:v1`: `{ version, habitos: { id: { puntoDePartida, meta, trofeoObtenido, registros } } }`.
- localStorage es la única fuente de verdad. Estado, progreso y promedios se calculan con `evaluarHabito`.
- La spec 09 **§5b no se implementa**.

### Cambios en el módulo

| Dónde | Cambio |
|---|---|
| `catalogo.js` `validarConfiguracion` | Exigir la dirección según `mejorEs` |
| `almacen.js` `configurarHabito` | Rechazar si el hábito ya está declarado |
| `almacen.js` | Nuevo `borrarHabito(id)`, que borra y notifica |
| `almacen.js` `guardarRegistro` | Sin cambios: ya exige declaración previa |
| `tests/` | Casos de dirección, redeclaración y borrado; ajustar los que redeclaran |
| `app/src/demo/datos/repositorio.ts`, `useRegistros.ts` | Se borran |

## Estados

- Promedio reciente: últimos 7 días **cargados**.
- 1: progreso < 40%. 2: < 80%. 3: ≥ 80%.
- Tolerancia de 5 puntos al bajar (ya implementada en `calculo.js`).

## Criterios de aceptación

- [ ] No se puede guardar un objetivo en la dirección equivocada ni igual al promedio.
- [ ] Lo declarado no se puede editar; Reiniciar lo borra.
- [ ] Recargar la página conserva los datos y el mismo estado en cada habitación.
- [ ] Cargar días cambia solo la habitación de ese hábito.
- [ ] `npm test` pasa.
