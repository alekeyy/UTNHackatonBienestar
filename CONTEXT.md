# Bene Stare

Colores y reglas visuales: [PALETA.md](PALETA.md).

Juego web en el que cada hábito que una persona quiere cambiar es una habitación, y la habitación refleja cómo viene esa persona. Hackatón UTN, temática bienestar.

## Hábitos y datos

**Hábito**:
Una de las tres conductas del catálogo cerrado: fumar, sueño o celular.
_Avoid_: meta, objetivo, tracker

**Registro**:
El único valor que la persona carga para un hábito en un día (cigarrillos, horas dormidas u horas de pantalla).
_Avoid_: entrada, dato diario, log

**Sin dato**:
Un día sin registro. Es neutro: nunca cuenta como un día malo.
_Avoid_: día perdido, falta, fallo

**Punto de partida**:
El valor del hábito al empezar, contra el que se mide el progreso.
_Avoid_: línea base, baseline, valor inicial

**Meta**:
El valor del hábito al que la persona quiere llegar.
_Avoid_: objetivo, target

**Progreso**:
Qué parte del camino entre el punto de partida y la meta recorrió la persona, de 0 a 100 %.
_Avoid_: avance, score, puntaje

**Recomendación**:
Una meta propuesta a partir del punto de partida: *De a poquito*, *A buen ritmo* o *Con todo*.
_Avoid_: perfil, plan, nivel

## Habitación

**Sala de gestión**:
El lugar de inicio, con la computadora desde la que se declara, se carga y se viaja a las habitaciones.
_Avoid_: pasillo, lobby, menú

**Habitación**:
El espacio de un hábito que ve la persona: un cuarto en corte isométrico que cambia según su mood.
_Avoid_: sala, cuarto, room

**Mood**:
Cómo se ve una habitación según el progreso: 1 (mal), 2 (normal) o 3 (bien).
_Avoid_: estado, nivel, fase

**Habitación cerrada**:
Una habitación de un hábito que todavía no tiene ningún registro.
_Avoid_: bloqueada, deshabilitada

**Retroceso**:
Cuando registros nuevos hacen bajar el mood de una habitación, de golpe o de a poco.
_Avoid_: recaída, fracaso, fallo

**Regreso**:
Cuando la persona vuelve a cargar después de varios días sin dato.
_Avoid_: reactivación, vuelta tras abandono

**Objeto**:
Un mueble o elemento que se puede poner o sacar de una habitación.
_Avoid_: prop, ítem, mueble

**Estado de objetos**:
Qué objetos tiene puestos una habitación y en qué piso.
_Avoid_: estado (a secas), layout

## Demo

**Perfil de demo**:
Una persona ficticia, con sus registros, puntos de partida y metas, que se carga para mostrar la app en la presentación.
_Avoid_: usuario mock, seed, usuario de prueba
