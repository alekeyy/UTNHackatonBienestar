# Spec 06 — Datos de demo

Prioridad: seed de datos **P0**. Guion: [spec 14](14-plan-implementacion.md).

## Datos precargados (seed)

- 3 semanas (21 días) por hábito, con algún día "sin dato" para mostrar que no penaliza.
- **Fumar**: debe quedar en **estado 1** al arrancar, y los días que se cargan en vivo deben llevarlo a 2 o 3. Ejemplo: partida 15, meta 3; los últimos 7 días cargados promedian ~12 (progreso 25%). Cargar en vivo 5–7 días anteriores con valores bajos **no** alcanza (el promedio usa los últimos 7 cargados, y los nuevos días deben ser los más recientes): dejar **sin dato** los últimos días antes de "hoy" y cargar esos en vivo con valores de 3–4.
- **Sueño** y **Celular**: uno en estado 2 y otro en estado 3 para mostrar variedad.
- Parámetro `?demo=1` para resetear al seed antes de cada ensayo.

## Checklist de ensayo

- [ ] Reset al seed funciona.
- [ ] La transición de Fumar se ve en la máquina de la presentación.
- [ ] Funciona offline (assets locales, sin CDN obligatorio) por si falla la red.
- [ ] Ensayado ×3 con cronómetro.
