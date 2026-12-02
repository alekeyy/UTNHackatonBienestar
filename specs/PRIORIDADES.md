# Prioridades — Casa de hábitos

> **Actualizado (2026-12-02):** ver [spec 10](10-cambios-grill-2026-12-02.md) y la spec 14, que mandan donde haya contradicción.

Backlog ordenado para las 48 h. Regla: **no se empieza un P1 hasta que todos los P0 funcionan de punta a punta**, aunque sea feo.

Leyenda de dueño: **C** = Claude (diseño + módulo compartido) · **S** = dueño de Sueño · **Ce** = dueño de Celular · **F** = dueño de Fumar · **Todos** = el equipo.

---

## P0 — Defender a toda costa (sin esto no hay demo)

| # | Tarea | Dueño | Spec |
|---|---|---|---|
| P0.1 | Módulo compartido: formato de datos + `calcularEstado()` (estado, progreso, tendencia, zona de tolerancia) | C | [01-modulo-datos](01-modulo-datos.md) |
| P0.2 | Persistencia en localStorage (leer/guardar/editar días, sin futuro) | C | [01-modulo-datos](01-modulo-datos.md) |
| P0.3 | Escena Three.js base: pasillo con 3 puertas, navegación a cada habitación y vuelta | Todos | [02-flujo-pantallas](02-flujo-pantallas.md) |
| P0.4 | Habitación **Fumar** con 3 estados visuales (luz, paleta, props) | F | [03-habitaciones](03-habitaciones.md) |
| P0.5 | Habitación **Sueño** con 3 estados visuales | S | [03-habitaciones](03-habitaciones.md) |
| P0.6 | Habitación **Celular** con 3 estados visuales | Ce | [03-habitaciones](03-habitaciones.md) |
| P0.7 | **Transición animada** entre estados (1→2, 2→3) | C + Todos | [03-habitaciones](03-habitaciones.md) |
| P0.8 | Carga de días (incluye retroactiva y edición) desde la habitación | C | [02-flujo-pantallas](02-flujo-pantallas.md) |
| P0.9 | Datos precargados de demo (3 semanas; fumar arranca en estado 1) | C | [06-demo](06-demo.md) |

## P1 — Versión mínima completa

| # | Tarea | Dueño | Spec |
|---|---|---|---|
| P1.1 | Curva + tendencia en la habitación (desde 2–3 días; antes, mensaje "cargá más días") | C | [02-flujo-pantallas](02-flujo-pantallas.md) |
| P1.2 | Citas con personaje: textos y conversiones por hábito | S / Ce / F | [04-citas](04-citas.md) |
| P1.3 | Fuentes verificables de cada conversión (pendiente del diseño) | S / Ce / F | [04-citas](04-citas.md) |
| P1.4 | Personaje generado con IA (imagen/modelo) | Todos | [04-citas](04-citas.md) |
| P1.5 | Resumen mínimo de estado en el pasillo + puertas cerradas "cargá tu primer día" | C | [02-flujo-pantallas](02-flujo-pantallas.md) |
| P1.6 | Derivación a ayuda profesional en Fumar (tono cuidadoso) | F | [03-habitaciones](03-habitaciones.md) |
| P1.7 | Trofeo al llegar al 100% (hito permanente) | C | [05-retencion](05-retencion.md) |

## P2 — Si sobra tiempo

| # | Tarea | Dueño | Spec |
|---|---|---|---|
| P2.1 | Onboarding completo (elegir hábito, partida, meta, días pasados) — en la demo se menciona o se graba | C | [02-flujo-pantallas](02-flujo-pantallas.md) |
| P2.2 | Galería / línea de tiempo del camino recorrido — **lo primero que se corta** | C | [05-retencion](05-retencion.md) |
| P2.3 | Pulido visual, sonido, micro-animaciones | Todos | — |

## Fuera de alcance (solo pitch)

- Polvo por falta de carga.
- Alertas de recaída con el personaje y acompañamiento profesional.
- Cuentas / login / sincronización.
- Hábitos fuera del catálogo cerrado.

---

## Orden de corte si falta tiempo

1. Galería (P2.2)
2. Onboarding (P2.1) → se reemplaza por datos precargados
3. Trofeo (P1.7)
4. Personaje con IA (P1.4) → la cita se muestra como tarjeta sin personaje
5. **Nunca se corta:** 3 estados + transición animada + 3 habitaciones.

## Plan sugerido de 48 h

| Bloque | Objetivo | Hito de control |
|---|---|---|
| 0–4 h | P0.1, P0.2 listos; escena base con pasillo y puertas vacías | `calcularEstado()` testeado con datos de demo |
| 4–20 h | Cada dueño arma su habitación en 3 estados (P0.4–P0.6) | Las 3 habitaciones cambian de estado con un selector manual |
| 20–28 h | Carga de días + transición animada + seed de demo (P0.7–P0.9) | **Demo P0 corre de punta a punta** |
| 28–40 h | P1 (curvas, citas, fuentes, resumen, trofeo) | Demo completa sin galería |
| 40–44 h | P2 si hay margen | — |
| 44–48 h | Congelar features, ensayar demo de 3 min, pitch | Ensayo cronometrado ×3 |
