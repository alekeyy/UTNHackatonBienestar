# Spec 24 — Diagrama de arquitectura en Mermaid — BORRADOR

> **BORRADOR: falta refinar.** No implementar todavía. Se corrige cuando se tome esta spec.
>
> Para revisar al refinar:
> - Faltan archivos (catalogo, fechas y otros) y conexiones.
> - La ubicación ya está decidida: el README.

Prioridad: **P2** (documentación para el equipo, no cambia el juego).

## Qué problema resuelve

Hoy la estructura está repartida entre `AGENTS.md` (tabla "Dónde está lo que más se repite"), `CONTEXT.md` (glosario) y las specs. Para ver de un vistazo qué habla con qué, hay que leer el código.

## Qué se propone

Un diagrama **Mermaid** de la estructura de `app/src/`, en el `README.md` de la raíz, en una sección "Arquitectura".

- Mermaid se dibuja solo en GitHub: no hace falta herramienta ni dependencia.
- Un solo diagrama de **capas y dependencias**, no de cada archivo. Muestra: `datos/` (calcula y guarda), `mundo/` (dibuja en 3D), `ui/` (pop-ups y botones), `frases/` (textos), `Juego.tsx` (los conecta) y `localStorage` (hoy).
- Una segunda vista opcional, de flujo de datos: "clic → acción → almacén → localStorage → componentes que se actualizan".
- Se escribe a mano. No se genera desde el código.

### Borrador del diagrama de capas

```mermaid
flowchart TD
  main[main.tsx] --> App[App.tsx]
  App --> Entrada[ui/Entrada]
  App --> Juego[Juego.tsx]

  Juego --> useHabitos[datos/useHabitos]
  Juego --> Mundo[mundo/Mundo]
  Juego --> Computadora[ui/Computadora]
  Juego --> Cita[ui/Cita]
  Juego --> AvisoGuardado[ui/AvisoGuardado]
  Juego --> SelectorEstado[debug/SelectorEstado]

  useHabitos --> instancia[datos/instancia]
  Computadora --> instancia
  AvisoGuardado --> instancia
  Computadora --> datosIndex[datos/index]
  instancia --> datosIndex
  datosIndex --> almacen[datos/almacen]
  datosIndex --> calculo[datos/calculo]
  datosIndex --> recomendaciones[datos/recomendaciones]
  datosIndex --> demo[datos/demo]
  almacen --> localStorage[(localStorage)]

  Cita --> frases[frases/*]
  Mundo --> Camara[mundo/Camara]
  Mundo --> Habitacion[mundo/Habitacion]
  Mundo --> Persona[mundo/Persona]
  Mundo --> Plataforma[mundo/Plataforma]
  Habitacion --> objetos[mundo/objetos]
  Habitacion --> Humo[mundo/Humo]
  Mundo --> salas[mundo/salas]
  Camara --> salas
  Persona --> movimiento[mundo/movimiento]
  Computadora --> Contador[ui/Contador]
  Computadora --> Volver[ui/Volver]

  classDef datos fill:#e8f1e4,stroke:#4a6b3c
  classDef mundo fill:#e4ecf6,stroke:#3c5a7a
  classDef ui fill:#f6eee2,stroke:#7a5a3c
  class useHabitos,instancia,datosIndex,almacen,calculo,recomendaciones,demo datos
  class Mundo,Camara,Habitacion,Persona,Plataforma,objetos,Humo,salas,movimiento mundo
  class Computadora,Cita,AvisoGuardado,Contador,Volver,Entrada ui
```

Nota: `mundo/` solo importa **tipos** de `datos/` (`Habito`, `HabitoId`), que es lo que pide AGENTS.md (recibe todo por props). El diagrama lo muestra como dependencia nula para lo que dibuja.

## Mantenimiento

- Se actualiza en el mismo PR que cambia una capa o una dependencia entre capas. No por cada archivo nuevo.
- El diagrama se revisa en el PR, como cualquier doc. No hay test automático en esta spec.

## Criterios de aceptación

- [ ] El `README.md` de la raíz tiene una sección "Arquitectura" con el diagrama.
- [ ] El diagrama se ve bien en GitHub (se renderiza, no aparece el código).
- [ ] Cada nodo del diagrama existe en `app/src/` (revisado a mano al aprobar).
- [ ] Ninguna flecha de `mundo/` a `datos/` salvo de tipos, que se indica en una nota.
- [ ] `npm run build` no cambia: el diagrama no toca el código.

## Conflictos y preguntas para el equipo

1. **Ubicación:** ¿en `README.md` de la raíz (propuesta) o en `docs/arquitectura.md`? Un `docs/` es carpeta nueva y AGENTS.md pide debate para eso.
