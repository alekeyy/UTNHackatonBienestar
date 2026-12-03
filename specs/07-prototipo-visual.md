# Spec 07 — Prototipo visual: landing + una habitación

> **Actualizado (2026-12-02):** ver [spec 10](10-cambios-grill-2026-12-02.md) y la spec 11, que mandan donde haya contradicción.

Prioridad: **primero que todo**. Timebox: **~2 h**. Objetivo: validar con los ojos el stack, el estilo y la cámara antes de repartir el trabajo.

Contexto: [00-diseno-original](00-diseno-original.md). Este spec reemplaza decisiones previas donde se contradigan (ver § Decisiones).

---

## Para Claude Code: qué hacer

Construí un prototipo navegable en `app/` con:

1. **Landing**: fachada 3D low-poly de la casa + título + botón "Entrar".
2. **Entrada animada**: la cámara viaja hacia la puerta, fundido a negro, aparece la habitación.
3. **Una habitación (Fumar)** recorrible en **primera persona** (WASD + mouse), sin salir de la caja.
4. **Selector de estado 1/2/3** (teclas `1` `2` `3` + panel de debug) que dispara la **transición animada** entre estados.

No implementes: módulo de datos, localStorage, carga de días, citas, pasillo, trofeo, galería. Todo eso viene después, con lo que aprendamos acá.

Al terminar, dejá en este archivo (§ Resultado) qué se hizo, qué costó y capturas o notas para el equipo.

---

## Decisiones tomadas (sesión de grill, 2026-12-02)

| Tema | Decisión |
|---|---|
| Tiempo | Quedan **~10 h reales** de hackatón. Todo se mide contra eso. |
| Motor | **React Three Fiber + drei** sobre Vite + TypeScript. El equipo sabe React; Three.js es nuevo. Plan B si el 3D no avanza en 2 h: panoramas 360° renderizados en Blender con visor web. |
| Estilo | **Low-poly**, colores planos. |
| Cámara | **Primera persona caminando**, sin física: la "colisión" es recortar la posición de la cámara a los límites de la caja de la habitación. Si en el test se siente mal → primera persona por puntos fijos (mirar con mouse, click para moverse). |
| Landing | Fachada 3D arriba + secciones de texto con scroll debajo. En el prototipo: fachada + título + botón, y **una** sección de texto de prueba. |
| Assets | Base de **un pack CC0** (Kenney Furniture Kit o Quaternius) + props clave propios hechos en Blender (vía MCP), exportados a GLB. En el prototipo se puede arrancar con primitivas. |
| Alcance | Trofeo y galería **en lo posible** (P1). Galería = página React 2D. Guardar historial `{ fecha, estado }` desde el primer día en el store (cuando exista). |
| Reparto | **En hold** hasta ver este prototipo. Propuesta en discusión: motor/visual · datos · integración, con contrato TS escrito en la hora 0. |

### Convenciones de assets (para que el pack escale con modelos propios)

- 1 unidad = 1 metro. Origen del modelo en la base.
- Materiales planos tomados de **una textura de paleta compartida** (estilo Kenney/Quaternius). Los modelos de Blender usan la misma paleta.
- `app/public/assets/<habitacion>/<prop>.glb`.
- `app/public/assets/CREDITOS.md`: fuente y licencia de cada asset.

---

## Setup

```bash
npm create vite@latest app -- --template react-ts
cd app
npm i three @react-three/fiber @react-three/drei
npm i -D @types/three leva   # leva: panel para ajustar colores/luces en vivo
```

Usar versiones compatibles entre sí (R3F v9 requiere React 19). Assets locales, sin CDN: la demo tiene que andar offline.

### Estructura sugerida

```
app/src/
  App.tsx                 // vista: 'landing' | 'habitacion', fundido entre ambas
  landing/
    Landing.tsx           // overlay HTML: título, bajada, botón, sección de scroll
    Fachada.tsx           // casa low-poly (primitivas o GLB)
  habitacion/
    tipos.ts              // contrato ConfigHabitacion (abajo)
    Habitacion.tsx        // arma caja + luces + props a partir de config + estado
    useTransicion.ts      // interpola paleta/luces/niebla y escala de props
    PrimeraPersona.tsx    // PointerLockControls + WASD + clamp a la caja
  habitaciones/
    fumar.ts              // config de Fumar (único en el prototipo)
  debug/
    SelectorEstado.tsx    // teclas 1/2/3 + botones + leva
```

---

## Contrato de habitación (borrador, se valida en el prototipo)

Las 3 habitaciones serán la **misma plantilla** con distinto config. Cada dev completa solo su config y sus modelos.

```ts
export type Estado = 1 | 2 | 3;

export interface AmbienteEstado {
  paredes: string;            // color hex
  piso: string;
  luzAmbiente: { color: string; intensidad: number };
  luzPrincipal: { color: string; intensidad: number; posicion: [number, number, number] };
  niebla?: { color: string; densidad: number };   // útil para Fumar
}

export interface PropConfig {
  id: string;
  modelo: string | 'primitiva';  // ruta GLB o placeholder
  posicion: [number, number, number];
  rotacion?: [number, number, number];
  escala?: number;
  estados: Estado[];             // en qué estados se ve
}

export interface ConfigHabitacion {
  id: 'fumar' | 'sueno' | 'celular';
  dimensiones: { ancho: number; alto: number; profundidad: number }; // metros
  ambiente: Record<Estado, AmbienteEstado>;
  props: PropConfig[];
}
```

## Habitación Fumar (prototipo)

Caja de ~5 × 2,8 × 5 m. Ideas (ajustar en vivo con leva):

| Estado | Ambiente | Props |
|---|---|---|
| 1 | Gris, luz baja y fría, **niebla densa**, ventana cerrada | Cenicero lleno, atados sobre la mesa |
| 2 | Neutro, más luz, niebla leve, ventana entreabierta | Cenicero vacío, un libro |
| 3 | Luz natural cálida, sin niebla, ventana abierta | Plantas, mate/taza, libro |

Tono: sin culpa, sin cifras alarmistas (ver [03-habitaciones](03-habitaciones.md)).

## Comportamiento

**Landing → habitación**
- Click en "Entrar" (o en la puerta 3D): la cámara se acerca a la puerta (~1 s), fundido a negro por CSS, cambia la vista, fundido de entrada.
- Una sección de texto debajo del hero, con scroll normal, para probar cómo convive el canvas con contenido HTML.

**Primera persona**
- Altura de ojos 1,6 m. Click para capturar el mouse; `Esc` lo libera. WASD con `KeyboardControls` de drei.
- Después de mover, recortar `x` y `z` de la cámara a los límites de la caja menos un margen de 0,3 m.
- Botón o tecla para volver a la landing.

**Transición de estado (el momento central de la demo)**
- Duración ~1,5–2 s, con easing.
- Interpolar en `useFrame`: colores de paredes/piso, color e intensidad de luces, densidad de niebla.
- Props que entran: escala 0 → 1. Props que salen: 1 → 0. Sin saltos.
- Sin GSAP salvo que haga falta; con `useFrame` + lerp alcanza.

## Criterios de aceptación

- [ ] `npm run dev` levanta la landing con la fachada y el título.
- [ ] "Entrar" lleva a la habitación con la animación y el fundido.
- [ ] Se camina en primera persona y no se puede atravesar las paredes.
- [ ] Teclas 1/2/3 cambian de estado con una transición fluida; los 3 estados se distinguen a simple vista.
- [ ] Funciona sin conexión (sin assets remotos).

## Preguntas que el prototipo tiene que responder

Al terminar, el equipo decide con esto a la vista:

1. ¿La primera persona caminando se siente bien o pasamos a puntos fijos?
2. ¿Se distinguen los 3 estados? ¿Alcanza con luz + paleta + niebla + props?
3. ¿La landing transmite la idea en 5 segundos?
4. ¿R3F es viable para el equipo en el tiempo que queda, o activamos el plan B (panoramas)?
5. Con eso: cerrar el **reparto** (en hold) y reescribir [PRIORIDADES](PRIORIDADES.md) para las horas restantes.

## Pendientes fuera de este spec

- Entrega y evaluación de la hackatón (demo en vivo, URL, video, deck, criterios): sin definir. Supuesto: demo en vivo + URL pública; la última hora se reserva para deploy y ensayo.
- `PRIORIDADES.md` todavía habla de 48 h y asigna dueños a "Claude": rehacer después del prototipo.

---

## Resultado

Estado: **construido y verificado con capturas automáticas (Playwright + Edge)**. Falta la prueba humana de sensación (ver abajo).

### Qué se hizo
- `app/` (Vite 8 + React 19 + R3F 9 + drei 10 + three 0.187 + leva). `npm run dev` / `npm run build` OK, 0 errores de tipos y lint.
- **Landing**: fachada low-poly (primitivas), cámara con balanceo suave, título + "Entrar" (también clickeable la puerta 3D) + una sección de texto con scroll.
- **Entrada**: cámara viaja a la puerta (~1 s) → fundido a negro CSS → sala → fundido de entrada.
- **Sala Fumar** en primera persona (PointerLock + WASD/flechas), colisión = clamp a la caja menos 0,3 m. Verificado: mantener ↑ 5 s no atraviesa la pared.
- **Estados 1/2/3** (teclas, botones, `#sala1|2|3` en la URL para saltar directo) con transición por amortiguación exponencial (~1,5 s): paleta, luces, niebla, cielo/ventana, props con escala 0↔1.
- Contrato `ConfigHabitacion` en `habitacion/tipos.ts`; Fumar es solo `habitaciones/fumar.ts` + `Primitivas.tsx`.
- Leva: velocidad de transición, velocidad de caminata, multiplicador de luz.

### Cambios al contrato (borrador)
- `AmbienteEstado.niebla` ahora es obligatorio (`densidad: 0` = sin niebla).
- Nuevo `AmbienteEstado.ventana: { apertura 0..1, cielo }`.
- `modelo: 'primitiva:<nombre>'` (nombre en `Primitivas.tsx`). Los GLB aún **no** están soportados (falta `useGLTF`).

### Notas para el equipo
- Se distinguen los 3 estados a simple vista solo con luz + paleta + niebla + props (ver capturas más abajo si las agregamos).
- Para capturar WebGL en headless: `--screenshot` de Edge NO sirve (canvas vacío); Playwright con `channel: 'msedge'` y `--use-angle=swiftshader` sí.
- Bundle de ~1,4 MB (todo three). Aceptable offline; no hay assets remotos.
- Con la cámara pegada a la pared de la ventana (margen 0,3 m) la ventana ocupa toda la vista: subir el margen a ~0,5 si molesta.

### Respuestas a las preguntas (provisorias)
1. **Primera persona**: no se pudo juzgar la *sensación* (mouse + pointer lock) sin una persona. **Pendiente de probar a mano.** Técnicamente anda y la sala es chica.
2. **3 estados**: sí se distinguen. Alcanza con luz + paleta + niebla + props; afinar con leva.
3. **Landing en 5 s**: transmite "casa con habitaciones", pero el texto actual es genérico. Decidir el claim real en equipo.
4. **R3F viable**: sí. El prototipo entero salió en una sesión corta; no hace falta plan B.
5. **Reparto / PRIORIDADES**: sin cerrar; depende de la prueba humana de (1).
