# Spec 18 — Habitaciones desacopladas

Estado: implementado. Objetivo: que cada dueño cambie su habitación sin poder romper las otras.

## Reglas

1. Una habitación no importa nada de otra.
2. Lo que es de una habitación vive en su carpeta. Si dos tienen un objeto igual (libros, planta, mesita) o una figura parecida, **se repite a propósito**.
3. Solo `mundo/habitaciones/index.ts` y `mundo/salas.ts` conocen las tres.

## Dónde está cada cosa (`app/src/`)

| Archivo | Contenido |
|---|---|
| `mundo/habitaciones/<id>/sala.ts` | Colores, humo y disposición de los objetos |
| `mundo/habitaciones/<id>/objetos.tsx` | Muebles |
| `mundo/habitaciones/<id>/personaje.tsx` | Personaje |
| `mundo/habitaciones/<id>/efecto.tsx` | Efecto por mood |
| `frases/<id>.js` | Citas |
| `intro/` | Intro y ayuda (spec 17), sin relación con las habitaciones |

`<id>` es `fumar`, `celular` o `sueno`.

## Lo que sí se comparte

Motor y reglas comunes: `formas.tsx`, `paleta.ts`, `animacion.ts`, `particulas.tsx`, `Humo.tsx`, `Plataforma.tsx`, `Habitacion.tsx`, `tipos.ts`, `comunes.tsx` (candado y computadora), `datos/`, `ui/` e `index.css`. Un cambio ahí afecta a las tres: revisarlo en equipo.

## Control

`app/tests/estructura.test.js` falla con `npm test` si hay un import roto, un cruce entre habitaciones, un objeto fuera de su catálogo o si la intro importa algo del juego además de la paleta.
