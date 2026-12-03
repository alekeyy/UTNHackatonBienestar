# Spec 06 — Demo (3 minutos) — IMPLEMENTADA

> **Estado: implementada** en `dev`. **Qué quedó distinto:** los datos de `?demo=1` están hechos. El guion es viejo: no hay puertas ni galería. La lista de ensayo no se verificó.

> **Actualizado (2026-12-02):** ver [spec 10](../10-cambios-grill-2026-12-02.md) y la spec 14, que mandan donde haya contradicción.

Prioridad: seed de datos **P0**. Fuente: [diseño original](../00-diseno-original.md) § Demo.

## Guión

| Tiempo | Paso |
|---|---|
| 0:00–0:30 | Sala personal con usuario precargado (3 semanas de datos). Mostrar las 3 puertas y su estado. |
| 0:30–1:15 | Entrar a **Fumar**, en estado 1. Mostrar la cita del personaje. |
| 1:15–2:15 | **Carga en vivo** de varios días pasados → transición animada de 1 a 2 o 3. |
| 2:15–2:45 | Galería del camino recorrido (si existe; si no, curva + trofeo). |
| 2:45–3:00 | Cierre + visión futura. Onboarding mencionado o grabado. |

## Datos precargados (seed)

- 3 semanas (21 días) por hábito, con algún día "sin dato" para mostrar que no penaliza.
- **Fumar**: debe quedar en **estado 1** al arrancar, y los días que se cargan en vivo deben llevarlo a 2 o 3. Ejemplo: partida 15, meta 3; los últimos 7 días cargados promedian ~12 (progreso 25%). Cargar en vivo 5–7 días anteriores con valores bajos **no** alcanza (el promedio usa los últimos 7 cargados, y los nuevos días deben ser los más recientes): dejar **sin dato** los últimos días antes de "hoy" y cargar esos en vivo con valores de 3–4.
- **Sueño** y **Celular**: uno en estado 2 y otro en estado 3 para mostrar variedad en el pasillo.
- Botón oculto o parámetro `?demo=1` para resetear al seed antes de cada ensayo.

## Checklist de ensayo

- [ ] Reset al seed funciona.
- [ ] La transición de Fumar se ve en la máquina de la presentación.
- [ ] Funciona offline (assets locales, sin CDN obligatorio) por si falla la red.
- [ ] Ensayado ×3 con cronómetro.
