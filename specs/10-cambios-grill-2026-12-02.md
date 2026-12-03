# Spec 10 — Cambios acordados: Bene Stare (grill del 2026-12-02)

**Este archivo y las specs 11 a 14 mandan sobre las specs 00 a 09 donde se contradigan. La [spec 15](15-navegacion-y-recomendaciones.md) manda sobre todas.** Las specs 02, 04, 07, 08 y PRIORIDADES se borraron por quedar reemplazadas (están en el historial de git).

El producto pasa a llamarse **Bene Stare**. Se reemplaza la intro de la casa y el carrusel por un único mundo low-poly con una sala de gestión en el centro y tres habitaciones a lo lejos.

## Decisiones

| # | Tema | Decisión |
|---|---|---|
| 1 | Entrada | Sin fachada ni texto: nombre "Bene Stare" y un botón minimalista **Ingresar** |
| 2 | Destino | Ingresar lleva a la **sala de gestión** |
| 3 | Mundo | La sala de gestión y 3 habitaciones a lo lejos |
| 4 | Movimiento | **WASD o clic** |
| 5 | Cámara | **Isométrica fija** |
| 6 | Computadora | En la sala de gestión: "¿Qué hábito querés tratar?" (Fumar, Pantalla, Sueño) |
| 7 | Declaración inicial | Promedio actual y objetivo. **No se pueden cambiar** |
| 8 | Validación | Objetivo distinto del promedio: **menor** en Fumar y Pantalla, **mayor** en Sueño |
| 9 | Error al declarar | Botón **Reiniciar hábito** |
| 10 | Carga diaria | En la misma computadora |
| 11 | Reporte semanal | Promedio de los **últimos 7 días cargados** |
| 12 | Estados | Progreso < 40%: 1. De 40% a < 80%: 2. Desde 80%: 3 |
| 13 | Tolerancia | Se mantiene: para bajar hay que caer 5 puntos bajo el corte |
| 14 | Persistencia | localStorage. El estado 1/2/3 **no se guarda**: se calcula cada vez |
| 15 | Se elimina | Intro de la casa, carrusel y vista en primera persona |
| 16 | Cambio de estado | La cámara viaja a la habitación, muestra la transición y vuelve |
| 17 | Habitación sin datos | Humo y candado; no se puede ir hasta cargar el primer día |
| 18 | Reporte visual | Un **cuadro** en cada habitación con el gráfico de monitoreo |
| 19 | Personajes | Uno especial por habitación. Al interactuar, sus frases salen en un **pop-up** |
| 20 | Frases | 10 por estado. Las conversiones de **dinero y tiempo** forman parte de esas 10 |

## Qué queda reemplazado

| Antes | Ahora | Spec |
|---|---|---|
| Nombre "Casa de hábitos" | Bene Stare | 11 |
| Landing con fachada (07) | Nombre + Ingresar | 11 |
| Pasillo con 3 puertas (00, 02) | Mundo con sala de gestión | 11 |
| Carrusel sin caminar (08) y primera persona (07) | Un mundo isométrico; se viaja desde la computadora | 11 |
| Onboarding opcional (02) y primer día sin configurar (09 §5b) | Declaración obligatoria en la computadora | 12 |
| Meta sugerida y punto de partida derivado (09 §5b) | No existen | 12 |
| Personaje compartido y tarjetas (04) | Un personaje por habitación con 30 frases | 13 |
| Curva dentro de la habitación como panel (02) | Cuadro en la pared | 13 |

## Qué sigue vigente

- Catálogo cerrado de 3 hábitos, un número por día, carga retroactiva sin fechas futuras.
- `progreso = (inicial − promedio reciente) / (inicial − objetivo)`, recortado entre 0 y 1.
- Días sin dato no cuentan como malos. Sin rachas.
- Tono cuidadoso en Fumar, sin cifras alarmistas y con acceso visible a ayuda profesional.
- Dinero y tiempo solo con conversiones verificables y fuente citada.
- Trofeo (P1) y galería (P2). El trofeo es el único resultado calculado que se guarda, porque es permanente.
- En el código, el hábito "Pantalla" sigue con el id `celular`.

## Supuestos a confirmar en el equipo

Son definiciones de Claude que no se discutieron de forma explícita.

1. Declarar es obligatorio antes de cargar días; la habitación se abre con el primer día cargado, no al declarar.
2. Ubicación: Fumar arriba, Pantalla a la derecha, Sueño abajo a la izquierda.
3. El cuadro muestra los 7 días y tres números: promedio declarado, promedio cargado y objetivo.
4. El gráfico sale de la computadora y vive solo en el cuadro.
5. La demo se carga solo con `?demo=1` (la spec 09 la cargaba también cuando no había datos).
6. Reiniciar borra declaración, registros y trofeo de ese hábito, con confirmación.
