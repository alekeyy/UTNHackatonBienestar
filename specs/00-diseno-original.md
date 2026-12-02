# Casa de hábitos — Diseño acordado (Hackatón UTN)

Fecha: 2026-12-01. Resultado de la sesión de "grill" de diseño.

## Idea
Sitio web con un videojuego 3D ambientado en una casa. Cada hábito tiene su habitación, y la habitación refleja la evolución del usuario (estado 1 mal / 2 normal / 3 bien). Tesis: que el usuario siga cargando datos incluso después de lograr su meta, para sostener el cambio, evitar recaídas y apreciar el camino recorrido.

## Contexto y restricciones
- Hackatón de 48 horas, temática bienestar, equipo de 3 personas.
- Cada integrante es dueño de los datos de una habitación (sueño, celular, fumar). El diseño y el módulo compartido los hace Claude.
- Stack: web con Three.js, modelos 3D gratuitos, personajes generados con IA.
- Persistencia: localStorage, sin login. Cuentas = paso futuro.
- Usuarios objetivo: cualquier persona que quiera mejorar un hábito, incluyendo hábitos de mayor riesgo. Mayor desafío: retener y evitar abandono.

## Catálogo de hábitos (cerrado, 3, en paralelo)
| Hábito | Dato diario | Mejor es |
|---|---|---|
| Sueño | horas dormidas | más |
| Celular | horas de pantalla | menos |
| Fumar | cigarrillos | menos |

Fumar entra con tono cuidadoso y derivación a ayuda profesional. Sin cifras alarmistas ni comparación con el "fumador promedio".

## Flujo
1. Onboarding: elegir hábito, definir punto de partida y meta, cargar días pasados.
2. Sala personal: pasillo con 3 puertas y resumen mínimo de estado. Habitaciones sin datos aparecen cerradas ("cargá tu primer día").
3. Habitación: estado visual, curva/tendencia, citas con personaje.

## Reglas de datos
- Un número por hábito por día.
- Carga retroactiva sin límite hacia el pasado; no se carga el futuro. Los días cargados se pueden editar.
- Con 1 día cargado se desbloquea la habitación. Curva y tendencia desde 2–3 días; antes se muestra "cargá más días para ver tu curva".
- Días sin dato = "sin dato", no cuentan como malos.

## Cálculo del estado
progreso = (punto de partida − promedio reciente) / (punto de partida − meta)
- Promedio reciente: últimos 7 días cargados.
- Estado 1: progreso < 40%. Estado 2: < 80%. Estado 3: ≥ 80%.
- Todo valor superior al 100% cuenta como 100%.
- Zona de tolerancia para que un solo mal día no cambie el estado.
- Comparación solo contra el propio punto de partida (se descartó el promedio poblacional).

## Citas
Un personaje (generado con IA) entrega una tarjeta calculada con el dato: dinero gastado, tiempo y actividades alternativas. Solo conversiones verificables, con fuentes citadas. Para fumar se evitan cifras discutidas tipo "minutos de vida perdidos".

## Retención
- Galería / línea de tiempo del camino recorrido. Sin rachas.
- Trofeo en la habitación al llegar al 100% de la meta; queda como hito permanente (también en la galería).
- Una habitación en estado 3 se mantiene aunque se deje de cargar.
- Visión futura (a decirlo en el pitch): polvo por falta de carga y alertas de recaída con el personaje, con acompañamiento profesional.

## Demo (3 minutos)
1. Sala personal con usuario precargado (3 semanas de datos).
2. Habitación en estado 1 (fumar) y su cita con el personaje.
3. Carga en vivo de varios días pasados y transición animada de 1 a 2 o 3.
4. Galería del camino recorrido. (Onboarding mencionado o grabado.)

## Prioridades si falta tiempo
- Defender: 3 estados con transición animada + 3 habitaciones completas.
- Versión mínima: citas y curvas.
- Cortar primero: galería. (El polvo ya quedó fuera del alcance.)

## Módulo compartido
Claude define una sola vez el formato de datos (hábito, fecha, valor, punto de partida, meta) y la función que devuelve estado, progreso y tendencia. Cada integrante aporta solo los textos y conversiones de su hábito.

## Pendientes
- Buscar y citar las fuentes de las conversiones de cada cita.
- Definir assets 3D gratuitos por habitación (3 estados vía luz, paleta y props).
