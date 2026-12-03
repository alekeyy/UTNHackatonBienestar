# Spec 16 — Contenido de las habitaciones: estética, personaje, citas y efectos

Estado: personajes, citas (10 por habitación) y efectos **implementados**. Ventana y despertador de Sueño implementados. Pendientes: guitarra, ventana de Fumar y la luz que parpadea en Sueño.

Precio del cigarrillo acordado: **US$7 el atado de 20** (reemplaza la referencia en pesos de la sección 3).

Usa los términos de [CONTEXT.md](../../CONTEXT.md) y los colores de [PALETA.md](../../PALETA.md): bloques de pocas cajas, sin texturas ni sombras suaves.

**Cambia la spec 13:** 10 citas por habitación, calculadas con los datos de la persona, en lugar de 10 por mood (30).

## Resumen

| | Fumar | Pantalla | Sueño |
|---|---|---|---|
| Idea | Un living que recupera el aire | Un cuarto que vuelve a tener vida fuera de la pantalla | Un dormitorio que pasa de la noche en vela al amanecer |
| Personaje | Fénix | Narciso | Morfeo |
| Efecto | Humo (ya existe) | Enjambre de notificaciones | Pensamientos que no paran / Zzz |

## 1. Estética y muebles

"Ya" = existe en `mundo/habitaciones/<id>/objetos.tsx` (spec 18). "Nuevo" = hay que modelarlo.

### Fumar

| Objeto | Mood 1 | Mood 2 | Mood 3 | |
|---|---|---|---|---|
| Sillón, mesa baja | fijos | fijos | fijos | Ya |
| Sobre la mesa | cenicero lleno y atados | cenicero vacío y libros | taza y libros | Ya |
| Ventana en la pared | cerrada | entreabierta | abierta | Nuevo |
| Plantas | una chica | una | grande y una segunda | Ya |

### Pantalla

| Objeto | Mood 1 | Mood 2 | Mood 3 | |
|---|---|---|---|---|
| Escritorio | celular prendido | celular apagado y libros | celular chico y libros | Ya |
| Fondo | tele prendida | mesita con taza | mesita con taza | Ya |
| Estante | — | — | con libros | Ya |
| Guitarra apoyada | tirada | de pie | de pie | Nuevo |
| Plantas | una chica | una | dos | Ya |

### Sueño

| Objeto | Mood 1 | Mood 2 | Mood 3 | |
|---|---|---|---|---|
| Cama | con pantalla encima | ordenada | con manta | Ya |
| Despertador | grande, parpadea | quieto | quieto | Nuevo |
| Ventana | noche | noche con estrellas | amanecer | Nuevo |
| Libros y plantas | una planta chica | planta | libros y dos plantas | Ya |

## 2. Personajes

Son figuras de mito, sin derechos de autor. Reemplazan a la planta como punto de interacción (spec 15).

| Hábito | Recomendado | Por qué | Bloques | Alternativas |
|---|---|---|---|---|
| Fumar | **Fénix** | Renace de las cenizas: habla de volver a empezar | Ave ámbar de 5 cajas sobre el cenicero | La oruga azul de Alicia (fuma: manda otro mensaje) |
| Pantalla | **Narciso** | Quedó atrapado mirando su reflejo | Persona sentada frente a un cubo espejo | Argos, el de los cien ojos |
| Sueño | **Morfeo** | Dios griego de los sueños | Persona con dos alas planas | Un búho |

Evolución: Fénix gris y agachado, después de pie, después con alas abiertas. Narciso de cara al espejo, después de costado, después de espaldas a él. Morfeo despierto, después sentado, después flotando.

## 3. Citas

Se muestran en orden las que cumplen su condición. Sin culpa: si no hubo mejora, no se muestran las de "ganaste".

### Datos disponibles

| Nombre | Qué es |
|---|---|
| `partida`, `meta` | Declarados |
| `hoy` | Promedio de los últimos 7 registros |
| `ganado` | Mejora diaria: `partida − hoy` (Fumar, Pantalla) o `hoy − partida` (Sueño) |
| `falta` | Distancia de `hoy` a `meta`, 0 si ya llegó |
| `dias` | Registros cargados |
| `mejor` | Mejor valor de los últimos 7 |
| `enMeta` | De los últimos 7, cuántos cumplen la meta |
| `pct` | Progreso de 0 a 100 |

"A este ritmo" es una proyección, no algo ya ocurrido: mantener esa palabra en el texto.

### Fumar

Precio de referencia: **$5.650** el atado de 20 (Philip Morris Box 20), o $282,50 por cigarrillo. Fuente: [lista de Massalin en Infokioscos](https://infokioscos.com.ar/precios-massalin), vigente desde el 8/8/2026. No es una fuente oficial: el dueño debe confirmarlo y fechar la tarjeta.

| # | Condición | Texto |
|---|---|---|
| F1 | siempre | Llevás {dias} días anotados. Mirar el número también es avanzar. |
| F2 | ganado > 0 | Empezaste en {partida} por día y hoy promediás {hoy}. |
| F3 | ganado > 0 | A este ritmo son {ganado×7} cigarrillos menos por semana. |
| F4 | ganado > 0 | A este ritmo, en 30 días quedan ${ganado×30×282,5} en tu bolsillo. (con fuente) |
| F5 | hoy > 0 | Hoy el cigarrillo te cuesta unos ${hoy×30×282,5} por mes. (con fuente) |
| F6 | falta > 0 | Estás a {falta} por día de tu meta. |
| F7 | dias ≥ 3 | Tu mejor día reciente fue de {mejor}. ¿Qué tuvo de distinto? |
| F8 | enMeta > 0 | {enMeta} de tus últimos 7 días ya estuvieron en la meta. |
| F9 | pct ≥ 50 | Recorriste el {pct}% del camino. |
| F10 | ganado ≤ 0 | Hoy promediás {hoy}. No borra nada: desde acá se sigue. |

El pop-up de Fumar muestra siempre la línea gratuita **0800-999-3040** ([Ministerio de Salud](https://www.argentina.gob.ar/salud/glosario/tabaquismo)).

### Pantalla

| # | Condición | Texto |
|---|---|---|
| P1 | siempre | Llevás {dias} días anotados. Verlo es el primer paso. |
| P2 | ganado > 0 | Pasaste de {partida} h a {hoy} h de pantalla por día. |
| P3 | ganado > 0 | A este ritmo recuperás {ganado×7} h por semana. |
| P4 | ganado×7 ≥ 2 | Eso equivale a {ganado×7÷2} películas de 2 h por semana. |
| P5 | ganado > 0 | Sostenido un año, son {ganado×365÷24} días enteros para vos. |
| P6 | hoy > 0 | Hoy la pantalla ocupa {hoy×7} h de tu semana. ¿Cuáles elegirías de nuevo? |
| P7 | falta > 0 | Te faltan {falta} h por día para tu meta. |
| P8 | dias ≥ 3 | Tu mejor día reciente fue de {mejor} h. ¿Qué hiciste ese día? |
| P9 | enMeta > 0 | {enMeta} de tus últimos 7 días ya estuvieron en la meta. |
| P10 | ganado ≤ 0 | Hoy promediás {hoy} h. Probá un rato corto sin el celular. |

### Sueño

Referencia: se recomiendan 7 horas o más en adultos de 18 a 60 años. Fuente: [consenso AASM y Sleep Research Society, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/).

| # | Condición | Texto |
|---|---|---|
| S1 | siempre | Llevás {dias} noches anotadas. |
| S2 | ganado > 0 | Pasaste de {partida} h a {hoy} h por noche. |
| S3 | ganado > 0 | A este ritmo sumás {ganado×7} h de sueño por semana. |
| S4 | ganado > 0 | En 30 noches serían {ganado×30} h más de descanso. |
| S5 | hoy < 7 | Promediás {hoy} h. Para adultos se recomiendan 7 o más. (con fuente) |
| S6 | hoy ≥ 7 | Promediás {hoy} h, dentro de lo recomendado para adultos. (con fuente) |
| S7 | falta > 0 | Te faltan {falta} h para tu meta. ¿Podés adelantar un poco la hora de acostarte? |
| S8 | dias ≥ 3 | Tu mejor noche reciente fue de {mejor} h. ¿Qué hiciste antes? |
| S9 | enMeta > 0 | {enMeta} de tus últimas 7 noches llegaron a la meta. |
| S10 | ganado ≤ 0 | Hoy promediás {hoy} h. Una mala racha no define el camino. |

## 4. Efectos

Mismo mecanismo que `Humo.tsx` (partículas con un `nivel` por mood y transición suave), con bloques en lugar de sprites.

| Hábito | Mood 1 | Mood 2 | Mood 3 |
|---|---|---|---|
| Fumar | humo denso | humo leve | aire limpio |
| Pantalla: **notificaciones** | muchos cubos menta y ámbar que aparecen y rebotan | pocos y lentos | ninguno; hojas que flotan |
| Sueño: **insomnio y descanso** | cubos violetas girando rápido sobre la cama | pocos y lentos | "Z" que suben despacio desde la cama |

Reemplaza el humo que hoy tienen Pantalla y Sueño en mood 1 (`mundo/salas.ts`).

## Cambios de código que implica

- `ui/Cita.tsx`: hoy llama `texto()` sin datos y agrupa por mood. Debe recibir los datos, filtrar por condición y mostrar la fuente.
- `frases/*.js`: una lista de 10 con `si(d)`, `texto(d)` y `fuente`.
- Nuevo cálculo de `ganado`, `falta`, `mejor`, `enMeta` y `pct`, con tests.
- Dos componentes de efecto y los objetos nuevos: ventana, guitarra, despertador y 3 personajes.
- Colores nuevos, si los hay, van primero a PALETA.md (lo exige un test).

## A decidir en el equipo

1. ¿10 citas por habitación o 30 (10 por mood)?
2. Personajes: los recomendados o las alternativas.
3. Precio del atado.
4. Orden si falta tiempo: citas, efectos, personajes, objetos nuevos.
