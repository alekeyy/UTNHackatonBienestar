# Spec 03 — Habitaciones y estados visuales — IMPLEMENTADA

> **Estado: implementada** en `dev`. **Qué quedó distinto:** el contrato `crearHabitacion` no existe: cada habitación está en su carpeta ([spec 18](18-habitaciones-desacopladas.md)). La luz es la misma en todas. Faltan objetos que pide la [spec 16](16-contenido-de-habitaciones.md), como la guitarra.

Prioridad: **P0** (3 habitaciones + 3 estados + transición). Fuente: [diseño original](../00-diseno-original.md) § Idea, Pendientes.

Cada integrante es dueño de una habitación. Todas comparten la misma interfaz: reciben `estado` (1/2/3) del módulo compartido y lo representan.

## Contrato común

```js
// Cada habitación exporta:
crearHabitacion(scene) → {
  aplicarEstado(estado, { animar: boolean }), // 1 | 2 | 3
  mostrarTrofeo(),
  destruir()
}
```

- Los 3 estados se logran con **luz, paleta y props** (no hace falta modelar 3 habitaciones distintas).
- **Transición animada** (~1,5–2 s): interpolar intensidad/color de luces y paleta, y hacer aparecer/desaparecer props (escala o fade). Es el momento central de la demo.
- Modelos 3D **gratuitos** con licencia que permita uso (anotar fuente y licencia de cada asset en `assets/CREDITOS.md`).

## Sueño — dueño: S

| Estado | Idea de ambientación (a definir por el dueño) |
|---|---|
| 1 | Luz fría/dura, cama desordenada, pantallas encendidas |
| 2 | Luz neutra, algo de orden |
| 3 | Luz cálida tenue, cama hecha, ambiente de descanso |

## Celular — dueño: Ce

| Estado | Idea de ambientación |
|---|---|
| 1 | Habitación dominada por el brillo de pantallas, poco movimiento |
| 2 | Pantalla presente pero con otros objetos en uso |
| 3 | Celular guardado, libros/instrumento/plantas en primer plano |

## Fumar — dueño: F

| Estado | Idea de ambientación |
|---|---|
| 1 | Ambiente gris/opaco, ventana cerrada |
| 2 | Algo más de luz, ventana entreabierta |
| 3 | Luz natural, ventana abierta, plantas |

Reglas de tono (obligatorias):
- Tono cuidadoso, sin culpa.
- **Sin cifras alarmistas** ni comparación con el "fumador promedio".
- Acceso visible a **ayuda profesional** (línea de ayuda / recurso oficial; el dueño busca y cita el recurso local).

## Pendiente

- Elegir assets concretos por habitación y registrar licencias.

## Criterio de aceptación

- Cada habitación muestra los 3 estados claramente distinguibles a simple vista.
- `aplicarEstado(n, { animar: true })` produce una transición fluida, sin saltos.
