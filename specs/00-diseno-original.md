# Bene Stare — Diseño original (Hackatón UTN)

Fecha: 2026-12-01. Resultado de la sesión de "grill" de diseño.

## Idea
Sitio web con un videojuego 3D ambientado en una casa. Cada hábito tiene su habitación, y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien). Tesis: que el usuario siga cargando datos incluso después de lograr su objetivo, para sostener el cambio, evitar recaídas y apreciar el camino recorrido.

## Contexto y restricciones
- Hackatón UTN, temática bienestar, equipo de 3 personas.
- Cada integrante es dueño del contenido de una habitación (sueño, pantalla, fumar).
- Stack: web con Three.js.
- Persistencia: localStorage, sin login. Cuentas = paso futuro.
- Usuarios objetivo: cualquier persona que quiera mejorar un hábito, incluyendo hábitos de mayor riesgo. Mayor desafío: retener y evitar abandono.

## Catálogo de hábitos (cerrado, 3, en paralelo)
| Hábito | Dato diario | Mejor es |
|---|---|---|
| Sueño | horas dormidas | más |
| Pantalla (`celular` en el código) | horas de pantalla | menos |
| Fumar | cigarrillos | menos |

Fumar entra con tono cuidadoso y derivación a ayuda profesional. Sin cifras alarmistas ni comparación con el "fumador promedio".

## Reglas de datos
- Un número por hábito por día.
- Carga retroactiva sin límite hacia el pasado; no se carga el futuro. Los días cargados se pueden editar.
- Con 1 día cargado se desbloquea la habitación (hay que declarar el hábito antes, [spec 12](12-computadora-y-datos.md)). Curva y tendencia desde 2–3 días; antes se muestra "cargá más días para ver tu curva".
- Días sin dato = "sin dato", no cuentan como malos.

## Cálculo del estado
progreso = (punto de partida − promedio reciente) / (punto de partida − objetivo)
- Promedio reciente: últimos 7 días cargados.
- Estado 1: progreso < 40%. Estado 2: < 80%. Estado 3: ≥ 80%.
- Todo valor superior al 100% cuenta como 100%.
- Zona de tolerancia para que un solo mal día no cambie el estado.
- Comparación solo contra el propio punto de partida (se descartó el promedio poblacional).

## Retención
- Galería / línea de tiempo del camino recorrido. Sin rachas.
- Trofeo en la habitación al llegar al 100% del objetivo; queda como hito permanente (también en la galería).
- Una habitación en estado 3 se mantiene aunque se deje de cargar.
- Visión futura (a decirlo en el pitch): polvo por falta de carga y alertas de recaída con el personaje, con acompañamiento profesional.
