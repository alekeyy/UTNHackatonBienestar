# Spec 15 — Viaje por computadora, recomendaciones y navegación

Decisiones del 2026-12-02, posteriores a las specs 10 a 14. **Manda sobre ellas donde se contradigan.** Estado: implementado en `app/`.

| Tema | Antes | Ahora |
|---|---|---|
| Viaje a una habitación | Puentes y caminar (11) | Solo desde la computadora: *Ir a la habitación*. Las de lejos son escenografía. Se vuelve con el bloque *Sala de gestión* o Esc |
| Habitación sin datos | Puente bloqueado con cartel (11) | Humo y candado; la computadora no ofrece ir hasta cargar el primer día |
| Objetivo | Sin sugerencias (10, 12) | Tres recomendaciones según el promedio; se puede ajustar a mano |
| Objetos 3D | Reutilizar los pastel (11) | Bloques nuevos de pocas cajas, como las maquetas |
| Panel de objetos y pisos (08) | Herramienta de debug | Eliminado. Queda en git y en `refined-low-poly-testing-design` |
| Luz y niebla | Por habitación (14, riesgo T3) | Una luz común; el estado cambia color, objetos y humo |
| Cita (13) | Personaje propio por habitación | Por ahora se lee en la planta, con 3 textos de ejemplo por estado |

## Recomendaciones

`app/src/datos/recomendaciones.js`. Al elegir una se completa el objetivo; con − y + se puede mover.

| Grupo | Texto | Fumar | Pantalla | Sueño |
|---|---|---|---|---|
| **De a poquito** | Un cambio chico, casi sin notarlo | −1 | −0,5 h | +0,5 h |
| **A buen ritmo** | Se siente, sin dar vuelta tu rutina | −25 % | −25 % | +1 h |
| **Con todo** | Un cambio grande en tu día a día | −50 % | −50 % | +2 h |

- Fumar redondea a enteros y las horas a 0,5, siempre hacia abajo. Se ocultan las repetidas o imposibles.
- Sueño nunca recomienda más de 9 h. **A confirmar por el equipo**, igual que los porcentajes.
- Futuro: objetivo por etapas ("uno menos por día" que avanza solo). Hoy no se puede: lo declarado es fijo (spec 10 #7).

## Navegación y carga

- Botón de volver: bloque isométrico de tres caras con flecha sobre el eje de 30°; sube al pasar el mouse y baja al apretar. Versión chica dentro de la computadora.
- Contador: − y + (mantener apretado repite) o escribir. Se usa para promedio, objetivo y carga diaria.
- Colores: [`../PALETA.md`](../../PALETA.md).

## Pendiente

T8 (cuadro), T9 (personajes), T10 (30 frases con fuente), T11, T12. Hasta T8 no hay gráfico: salió de la computadora (spec 10, supuesto 4).

## Debug

`?demo=1` precarga el usuario de la demo en cada recarga. `?debug=1` muestra el selector de estado dentro de una habitación.
