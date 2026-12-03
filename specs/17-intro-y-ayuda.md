# Spec 17 — Intro y ayuda

Estado: implementado. Cambia la entrada de la spec 11. Las escenas son bloques isométricos en un canvas 2D (`intro/escenas.ts`). Todo lo de la intro y la ayuda vive en `app/src/intro/` (componentes, escenas e `intro.css`); de afuera solo toma la paleta.

## Intro

Cuatro pantallas, con el texto apareciendo palabra por palabra. Pasan solas o con clic, y hay "Saltar intro".

1. Bienvenido a Bene Stare
2. Estamos acá para cambiar.
3. Solo si tenés la fuerza que requiere.
4. ¿Cuento con vos? + **Ingresar**

Escenas: el piso se arma y baja la persona; camina a la computadora; sube tres escalones; aparecen las habitaciones a lo lejos.

## Ayuda

Se abre al ingresar y con el botón **Ayuda** de la sala de gestión. El texto se escribe solo.

1. Bienvenido a la oficina del bienestar. Acá vamos a trackear aquellos hábitos que queremos cambiar.
2. ¿Cómo? Vía la sala de gestión, donde poseemos una computadora que será la encargada de conocer nuestros hábitos.
3. Para tener en cuenta: una vez cargados podés visitar las habitaciones, donde se refleja el avance de tus objetivos, así como charlar con tu Bene-buddy.

## Objetos

Ver [spec 18](18-habitaciones-desacopladas.md).
