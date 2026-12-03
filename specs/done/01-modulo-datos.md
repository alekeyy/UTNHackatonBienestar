# Spec 01 — Módulo compartido de datos — IMPLEMENTADA

> **Estado: implementada** en `dev`. **Qué quedó distinto:** `estadoAlcanzado` no se guarda: el estado se calcula. Reiniciar un hábito borra su trofeo.

> **Actualizado (2026-12-02):** ver [spec 12](12-computadora-y-datos.md): dirección del objetivo, declaración fija y reinicio.

Dueño: Claude. Prioridad: **P0**. Fuente: [diseño original](../00-diseno-original.md) § Reglas de datos, Cálculo del estado, Módulo compartido.

Un único módulo que todas las habitaciones usan. Cada integrante **no** toca este código: solo aporta la config de su hábito (textos y conversiones).

## Catálogo (cerrado)

| id | Nombre | Unidad | Mejor es |
|---|---|---|---|
| `sueno` | Sueño | horas dormidas | más |
| `celular` | Celular | horas de pantalla | menos |
| `fumar` | Fumar | cigarrillos | menos |

## Formato de datos

```js
// Clave localStorage: "casa-habitos:v1"
{
  version: 1,
  habitos: {
    fumar: {
      puntoDePartida: 15,      // número, definido en onboarding
      meta: 3,                 // número, distinto del punto de partida
      trofeoObtenido: null,    // fecha ISO del primer 100%, o null
      estadoAlcanzado: 1,      // máximo estado "pegajoso" (ver Reglas)
      registros: {             // un valor por día, clave = fecha local YYYY-MM-DD
        "2026-11-10": 14,
        "2026-11-11": 15
      }
    },
    sueno:   { /* igual */ },
    celular: { /* igual */ }
  }
}
```

- Hábito sin objeto o sin registros = habitación **cerrada**.
- Fechas en hora local, formato `YYYY-MM-DD`.

## Reglas de carga

- Un número por hábito por día; volver a cargar un día lo **edita**.
- Retroactiva sin límite; **no** se acepta una fecha futura.
- Valores ≥ 0. Sueño ≤ 24, Celular ≤ 24.
- Días sin dato = "sin dato": no se rellenan ni cuentan como malos.

## API

```js
guardarRegistro(habito, fecha, valor)      // crea o edita; valida futuro y rango
borrarRegistro(habito, fecha)
configurarHabito(habito, { puntoDePartida, meta })
calcularEstado(habito) → {
  desbloqueada: boolean,     // ≥ 1 día cargado
  diasCargados: number,
  promedioReciente: number | null,
  progreso: number,          // 0..1, ya recortado
  estado: 1 | 2 | 3,
  tendencia: 'mejora' | 'estable' | 'empeora' | null, // null si < 3 días
  puedeMostrarCurva: boolean,// ≥ 3 días cargados
  trofeo: boolean
}
serieParaCurva(habito) → [{ fecha, valor }]  // ordenada, solo días cargados
```

## Cálculo

```
promedioReciente = promedio de los últimos 7 días CARGADOS (no calendario)
progreso = (puntoDePartida − promedioReciente) / (puntoDePartida − meta)
progreso = clamp(progreso, 0, 1)
```

La fórmula sirve para "más es mejor" y "menos es mejor" sin casos especiales: el signo del numerador y del denominador se cancela. Ej. sueño: partida 5 h, meta 8 h, promedio 7 h → (5−7)/(5−8) = 0,67.

Estados por umbral:

| Estado | Progreso |
|---|---|
| 1 (mal) | < 40% |
| 2 (normal) | 40% – < 80% |
| 3 (bien) | ≥ 80% |

### Zona de tolerancia (propuesta)

Para que un solo mal día no cambie el estado, se aplica **histéresis de 5 puntos**: para **bajar** de estado, el progreso tiene que caer 5 puntos por debajo del umbral (p. ej. de 3 a 2 recién con < 75%; de 2 a 1 con < 35%). Para subir se usa el umbral normal. El estado previo se guarda para poder aplicarla.

### Estado 3 pegajoso

Una habitación que llegó a estado 3 se mantiene en 3 aunque el usuario **deje de cargar** (sin datos nuevos el promedio no cambia, así que se cumple sola). Si carga datos nuevos que lo bajan más allá de la tolerancia, sí baja: el objetivo es reflejar la realidad, no premiar el abandono de la carga.

### Tendencia (propuesta)

Con ≥ 3 días: comparar el promedio de la mitad más reciente de los últimos 7 días cargados contra la mitad anterior, en la dirección "mejor es". Diferencia < 5% del rango (partida − meta) = `estable`.

### Trofeo

La primera vez que `progreso` llega a 1 se guarda `trofeoObtenido` con la fecha. Nunca se borra.

## Casos borde

- `puntoDePartida === meta` → inválido, el onboarding no lo permite.
- Promedio peor que el punto de partida → progreso 0 (estado 1), no negativo.
- 1–2 días cargados → estado calculado igual, curva oculta con "cargá más días para ver tu curva".

## Criterio de aceptación

- Tests unitarios de `calcularEstado` con los datos de demo de [06-demo](06-demo.md): fumar da estado 1, y tras cargar los días de la demo pasa a 2 o 3.
- Un solo día malo en estado 3 no lo baja a 2.
