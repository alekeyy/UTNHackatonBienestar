# Spec 29 — Versión móvil: que todo entre en un teléfono

> **Estado: lista para implementar.** Rama: `spec/version-movil`.

Prioridad: **P0** (en un teléfono, hoy el pop-up de la computadora se corta y *Cerrar* queda afuera).

## Teléfono de referencia

Un teléfono común parado, de **360 × 640**. También tiene que andar acostado (**640 × 360**). De 320 a 430 de ancho no se corta nada.

Cómo lo reconoce el CSS: ancho hasta 560 px (parado) o alto hasta 480 px (acostado). En una computadora no cambia nada.

## Problema (medido a 360 × 640)

| Dónde | Qué pasa | Por qué |
|---|---|---|
| Pop-up: declarar y cargar | El contenido mide 381 en un cuadro de 320: se corta, y *Cerrar* queda afuera | Las unidades del contador piden un ancho fijo y estiran toda la columna |
| Pop-up | En un teléfono real puede quedar debajo de la barra del navegador | El alto se mide en `vh`, que cuenta esa barra |
| Saludo de vuelta | Se sale 60 px de cada lado | No puede partirse en dos renglones |
| Cita del personaje | Tapa *Volver* y el estado. Acostado, se sale por arriba | Va pegada al personaje |
| Título de la habitación | Se pisa con *Estado 1 de 3* | Los dos van en el mismo renglón |
| Ayuda de teclas | Se pisa con el botón de silencio | Usa todo el ancho |

## Qué cambia

- **Contador:** las unidades ocupan el lugar que queda, y si no entran pasan al renglón de abajo. Es la causa del corte.
- **Pop-up de la computadora:** usa casi todo el ancho, con menos espacio vacío. Nunca es más alto que lo visible (`dvh`). Si el contenido no entra, se desliza hacia abajo **dentro** del pop-up, y *Hábitos* y *Cerrar* quedan siempre a la vista.
- **Recomendaciones:** una por renglón y más bajas, con los números a la derecha.
- **Ayuda (bienvenida):** nunca más alta que la pantalla; si no entra, se desliza.
- **Saludo:** se parte en renglones.
- **Cita:** tarjeta fija arriba, debajo del encabezado, sin la punta que señala al personaje. Parado, usa el ancho; acostado, va a la derecha.
- **Encabezado y ayuda de teclas:** texto un poco más chico. El título se parte antes de tocar lo de la derecha, y la ayuda deja libre el botón de silencio.

Es solo CSS, más un nombre de clase para la cita en `Mundo.tsx`. Sin colores ni dependencias nuevas.

## Criterios de aceptación

A 360 × 640 y 640 × 360, en intro, Ayuda, sala de gestión, pop-up (elegir, declarar, confirmar, cargar, reiniciar), habitación y cita:

- [ ] Nada se sale por izquierda, derecha ni arriba, y ningún pop-up se desliza de costado.
- [ ] El pop-up entra en lo visible, y *Cerrar* se ve sin deslizar.
- [ ] A todos los botones se llega deslizando hacia abajo.
- [ ] No se pisan: título, estado, *Volver*, Ayuda, cita, ayuda de teclas y silencio.
- [ ] A 1280 × 800 se ve igual que antes.

## Qué queda fuera

- Agrandar el mundo 3D con el teléfono parado: se ve chico, pero se usa.
- Cambiar los textos de teclas (`W A S D`, `E`, `Esc`) por textos para el dedo.
- Un control táctil para moverse: tocar el piso ya funciona.
