# Spec 05 — Retención

Prioridad: trofeo **P1**, galería **P2** (primero en cortarse). Fuente: [diseño original](00-diseno-original.md) § Retención, Idea.

Tesis: que el usuario siga cargando datos **después** de lograr su objetivo, para sostener el cambio, evitar recaídas y apreciar el camino recorrido.

## Decisiones

- **Sin rachas** (castigan al que falla un día y generan abandono).
- Días sin dato no cuentan como malos.
- Estado 3 se mantiene aunque se deje de cargar (ver [01-modulo-datos](01-modulo-datos.md)).

## Trofeo (P1)

> **A decidir por el equipo:** la idea del trofeo no está cerrada. Propuesta: un solo día no alcanza para ganarlo (hoy en el código sí alcanza).

- Aparece en la habitación la primera vez que el progreso llega al 100% del objetivo.
- Es permanente: no desaparece aunque el estado baje.
- También figura en la galería.

## Galería / línea de tiempo (P2)

- Recorrido cronológico por hábito: punto de partida, cambios de estado (con fecha), trofeos.
- Todo sale de los registros y de `trofeoObtenido`; los cambios de estado con fecha se calculan, no se guardan.

## Visión futura (solo pitch)

- Polvo en la habitación por falta de carga.
- Alertas de recaída a través del personaje, con acompañamiento profesional.
- Cuentas para no depender del navegador.
