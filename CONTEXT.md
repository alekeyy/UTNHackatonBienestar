# Bene Stare

Colores y reglas visuales: [PALETA.md](PALETA.md).

Juego web en el que cada hábito que una persona quiere cambiar es una habitación de una casa, y la habitación refleja cómo viene esa persona. Hackatón UTN, temática bienestar.

## Hábitos y datos

**Hábito**:
Una de las tres conductas del catálogo cerrado: fumar, sueño o pantalla (en el código, `celular`).
_Avoid_: meta, tracker

**Registro**:
El único valor que la persona carga para un hábito en un día (cigarrillos, horas dormidas u horas de pantalla).
_Avoid_: entrada, dato diario, log

**Sin dato**:
Un día sin registro. Es neutro: nunca cuenta como un día malo.
_Avoid_: día perdido, falta, fallo

**Punto de partida**:
El promedio que la persona declara al empezar, contra el que se mide el progreso. No se cambia (en el código, `puntoDePartida`).
_Avoid_: línea base, baseline, valor inicial

**Objetivo**:
El valor del hábito al que la persona quiere llegar. No se cambia (en el código, `meta`).
_Avoid_: meta (en textos), target

**Progreso**:
Qué parte del camino entre el punto de partida y el objetivo recorrió la persona, de 0 a 100 %.
_Avoid_: avance, score, puntaje

**Recomendación**:
Un objetivo propuesto a partir del punto de partida: *De a poquito*, *A buen ritmo* o *Con todo*.
_Avoid_: perfil, plan, nivel

## Habitación

**Habitación**:
El espacio de un hábito que ve la persona: una plataforma del mundo isométrico que cambia según su estado.
_Avoid_: sala (salvo "sala de gestión" y `SALAS` en el código), cuarto, room

**Sala de gestión**:
El lugar central, con la computadora donde se declara, se carga y se viaja a las habitaciones.
_Avoid_: pasillo, lobby, menú

**Estado**:
Cómo se ve una habitación según el progreso: 1 (mal), 2 (normal) o 3 (bien).
_Avoid_: mood, nivel, fase

**Habitación cerrada**:
Una habitación de un hábito que todavía no tiene ningún registro.
_Avoid_: bloqueada, deshabilitada

**Retroceso**:
Cuando registros nuevos hacen bajar el estado de una habitación, de golpe o de a poco.
_Avoid_: recaída, fracaso, fallo

**Regreso**:
Cuando la persona vuelve a cargar después de varios días sin dato.
_Avoid_: reactivación, vuelta tras abandono

**Objeto**:
Un mueble o elemento de una habitación; puede aparecer, desaparecer o crecer según el estado.
_Avoid_: prop, ítem, mueble

## Demo

**Perfil de demo**:
Una persona ficticia, con sus registros, puntos de partida y objetivos, que se carga para mostrar la app en la presentación.
_Avoid_: usuario mock, seed, usuario de prueba
