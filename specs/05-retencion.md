# Spec 05 — Retención

Prioridad: trofeo **P1**, galería **P2** (primero en cortarse). Fuente: [diseño original](00-diseno-original.md) § Retención, Idea.

Tesis: que el usuario siga cargando datos **después** de lograr su meta, para sostener el cambio, evitar recaídas y apreciar el camino recorrido.

## Decisiones

- **Sin rachas** (castigan al que falla un día y generan abandono).
- Días sin dato no cuentan como malos.
- Estado 3 se mantiene aunque se deje de cargar (ver [01-modulo-datos](done/01-modulo-datos.md)).

## Trofeo (P1)

- Aparece en la habitación la primera vez que el progreso llega al 100% de la meta.
- Es permanente: no desaparece aunque el estado baje.
- También figura en la galería.

## Galería / línea de tiempo (P2)

- Recorrido cronológico por hábito: punto de partida, cambios de estado (con fecha), trofeos.
- Datos derivables de los registros + `trofeoObtenido`; para registrar cambios de estado con fecha, guardar un historial `{ fecha, estado }` al recalcular.

## Visión futura (solo pitch)

- Polvo en la habitación por falta de carga.
- Alertas de recaída a través del personaje, con acompañamiento profesional.
- Cuentas para no depender del navegador.
- Sumar hábitos fuera de los tres del catálogo (venía de PRIORIDADES).
- Citas con actividades alternativas, como «con ese tiempo podrías haber leído N libros» (venía de la 04).
- Modelos 3D hechos en Blender en lugar de bloques (venía de la 08).
