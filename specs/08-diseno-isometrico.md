# Spec 08 — Diseño base propuesto: habitaciones isométricas en carrusel

> **Actualizado (2026-12-02):** ver [spec 10](10-cambios-grill-2026-12-02.md) y la spec 11, que mandan donde haya contradicción.

Estado: **propuesta de diseño base**, implementada como prueba en `app/`. Reemplaza, para la vista principal, la primera persona de [07-prototipo-visual](07-prototipo-visual.md) (que queda como vista alternativa de debug).

## La idea

Cada hábito es una **habitación en corte isométrico** (como la imagen de referencia: cuarto visto desde arriba, con las dos paredes del fondo y el piso, sin techo ni paredes frontales). Las habitaciones están en fila y la persona **desliza** de una a otra (arrastre, swipe, flechas o teclado), como pasar de "Fumar" a "Sueño" a "Celular".

- **Cámara ortográfica fija**: no se camina. Es más legible, más barato de renderizar y se parece a la referencia.
- **Corte sin geometría extra**: los materiales de la habitación son `BackSide`, así que desde una cámara afuera del lado +x/+z/+y las paredes cercanas y el techo desaparecen solos.
- **Estilo**: pastel low-poly (paleta muestreada de la referencia en `habitacion/paleta.ts`), sombras suaves, tone mapping neutro para no apagar los colores.
- **Fondo** con degradé propio por habitación; UI del juego (pop-up, candado, navegación) en crema / salmón / rojo terracota como la referencia.

## Reglas de producto

| Tema | Decisión |
|---|---|
| Estado 1/2/3 | El **humo** (capa de niebla suave) y los props cambian con el estado. En Fumar la **luz no depende del estado**: es la misma en 1, 2 y 3; solo cambia la niebla y los objetos. |
| Sin datos | Una habitación sin ningún día cargado se muestra **cerrada**: velo difuso + candado + "Cargá tu primer día de X". Guardar el primer día la abre con un fundido. |
| Carga de datos | Pop-up en el estilo del juego: chips de fecha (hoy, ayer…), otra fecha, selector de valor ± , "Guardar cambios" si el día ya tenía dato, y mini gráfico de los últimos 7 días (día sin dato ≠ día malo). No se cargan fechas futuras. |
| Objetos | **Uno de cada tipo**, botón-interruptor (poner / sacar). Los grupos se mueven juntos: Cuadros = 3 láminas, Tazas = 2, Plantas = 3. |
| Pisos | 3 + original: tablas, baldosas, alfombra (texturas procedurales, sin assets). |

## Arquitectura (responsabilidades separadas)

```
app/src/
  habitacion/     motor visual: Habitacion, formas, Primitivas, paleta, Humo, PrimeraPersona
  habitaciones/   una config por hábito: fumar (completa), sueno y celular (de prueba)
  demo/
    salas.ts        registro SALAS: id, nombre, unidad, config, fondo, datos iniciales
    Carrusel.tsx    fila de salas + gestos + navegación (solo DOM)
    SalaIso.tsx     un <Canvas> por sala (cada una tiene sus luces/niebla/fondo)
    Bloqueo.tsx     capa de "habitación cerrada"
    useSalas.ts     sala activa, modal, repos y bloqueos
    estado.ts       reducer puro de objetos (alternar / escena / aleatorizar / piso)
    objetos/        registro de objetos (definiciones con `partes`)
    datos/          RepositorioDatos (puerto) + adaptador en memoria, ModalDatos, useRegistros
```

Patrones: **registro + definiciones** (`SALAS`, `OBJETOS`: sumar una sala u objeto es agregar una entrada), **Strategy** para la colocación (`enPartes`, `aleatorio`), **reducer puro** con test (`estado.check.ts`), **puerto/adaptador** para los datos: el pop-up solo conoce `RepositorioDatos { listar, guardar }`, así que conectar la base real es escribir otro adaptador.

## Cómo probarlo

```bash
cd app && npm install && npm run dev
```

- `#sala3` entra directo a la habitación; `#sala3&escena` pone la escena de referencia; `#sala3&primera` abre la primera persona.
- En el panel: botón **Simular usuario nuevo** para volver a cerrar la habitación activa.
- `npx tsx src/demo/estado.check.ts` corre el test del reducer.

## Qué es de prueba y qué no

- Sueño y Celular son **habitaciones dummy** (solo colores y objetos fijos) para probar el deslizamiento.
- Los datos viven **en memoria**: no hay base ni persistencia entre recargas.
- Los objetos son primitivas procedurales; el siguiente salto de calidad sería Blender/GLB (ver convenciones de assets en el spec 07).
- Una `<Canvas>` por sala: las que están a más de una sala de distancia se pausan, pero con muchas habitaciones habrá que medir rendimiento en dispositivos flojos.
- Los swipes táctiles no están probados en un dispositivo real.
