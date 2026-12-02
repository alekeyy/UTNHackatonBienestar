# Spec 09 — Persistencia y estado de las habitaciones

Estado: **diseño**, sin implementar. Une el módulo de datos de la rama `claude/determined-lovelace-p8wk3x` (`src/datos/`, con tests) con la app de `dev` (`app/`, carrusel isométrico). Cubre P0.1, P0.2, P0.8 y P0.9 de [PRIORIDADES](PRIORIDADES.md).

## Problema hoy en `dev`

| Qué | Hoy | Consecuencia |
|---|---|---|
| Datos | `crearRepositorioMemoria` en `demo/datos/repositorio.ts` | Al recargar se pierde todo |
| Estado 1/2/3 | Un solo `useState` en `App`, que maneja el selector de debug | Las 3 salas muestran el mismo estado y cargar días no lo cambia |
| Seed | `datosIniciales` en `demo/salas.ts` (solo Fumar) | No sigue el spec 06 |

## 1. Dónde se guarda: `localStorage`, no `sessionStorage`

- `sessionStorage` se borra al cerrar la pestaña: el usuario volvería al otro día y su casa estaría vacía. Para hábitos diarios no sirve.
- `localStorage` sobrevive recargas y reinicios del navegador. Es lo que pide el spec 01 y lo que ya hace `almacen.js`.
- Una sola clave: `casa-habitos:v1`, con un JSON `{ version: 1, habitos: { fumar: { puntoDePartida, meta, trofeoObtenido, registros: { 'YYYY-MM-DD': número } } } }`.
- Si `localStorage` falla (modo privado, bloqueado) el almacén sigue en memoria sin romper. Si la versión no coincide, arranca vacío.
- **El estado 1/2/3 no se guarda**: se deriva cada vez reproduciendo los días en orden (`evaluarHabito`), con la histéresis aplicada paso a paso. Así editar un día pasado da siempre el mismo resultado. Solo `trofeoObtenido` se persiste, porque es permanente.

## 2. Dónde vive el módulo

Mover `src/datos/*.js` → `app/src/datos/` y `tests/*.test.js` → `app/tests/`.

- Se queda en JS (ya tiene tests con `node --test`, sin dependencias). En `app/tsconfig.app.json` agregar `"allowJs": true`: TypeScript infiere los tipos de los JSDoc y de los `return`.
- `app/package.json`: `"test": "node --test tests/*.test.js"`.
- `app/src/demo/datos/repositorio.ts` y `useRegistros.ts` se borran. El "puerto" para conectar una base real pasa a ser el parámetro `storage` de `crearAlmacen` (o un almacén con la misma API).
- `demo/salas.ts` deja solo lo visual (config, fondo, objetos, piso, `paso` del selector). Nombre, unidad, rangos y validación salen de `HABITOS` en `catalogo.js`; `datosIniciales` desaparece.

## 3. Conexión con React

Una única instancia y un hook:

```ts
// app/src/datos/instancia.ts
export const almacen = crearAlmacen()
if (urlPideDemo() || almacen.resumen().every((h) => !h.configurado)) cargarDemo(almacen)

// app/src/datos/useHabitos.ts
let version = 0
almacen.suscribir(() => { version++ })
export function useHabitos(): Record<SalaId, EstadoHabito> {
  const v = useSyncExternalStore(almacen.suscribir, () => version)
  return useMemo(() => Object.fromEntries(almacen.resumen().map((h) => [h.id, h])), [v])
}
```

El contador `version` existe porque `resumen()` crea objetos nuevos en cada llamada y `useSyncExternalStore` necesita un snapshot estable (si no, entra en loop). La suscripción interna debe registrarse **antes** que la de React para que el contador ya haya cambiado cuando React lea.

## 4. Estado de cada habitación

```ts
estadoSala(id) = override[id] ?? habitos[id].estado   // estado = 1 si no hay datos
bloqueada(id)  = !habitos[id].desbloqueada
```

- `Carrusel` recibe `estados: Record<SalaId, Estado>` en vez de un `estado` único, y se lo pasa a cada `SalaIso`. La primera persona usa `estadoSala('fumar')`.
- **Selector de debug → override.** Los botones 1/2/3 (y las teclas) fijan `override` de la **sala activa**; un botón nuevo "Datos" (tecla `0`) lo borra y vuelve al estado calculado. Así se pueden seguir probando los 3 estados sin tocar los datos.
- **Transición animada:** `Habitacion` ya interpola sola cuando cambia la prop `estado` (`useTransicion`). No hace falta nada más que cambiar la prop.
- **Que la transición se vea:** el pop-up tapa la sala. `guardarRegistro` devuelve `{ cambioDeEstado, despues, trofeoNuevo }`; si `cambioDeEstado`, el modal muestra "¡Tu habitación cambió!" ~0,6 s y se cierra solo. Es el momento clave de la demo (1:15–2:15).
- Histéresis, estado 3 pegajoso y trofeo ya los resuelve `calculo.js` / `almacen.js`; la UI no repite esa lógica.

## 5. Pop-up de carga (`ModalDatos`)

- Recibe `id` y usa el almacén directo: `registros` desde `almacen.serieParaCurva(id)`, guardar con `almacen.guardarRegistro(id, fecha, valor)` dentro de `try/catch`. El `message` de `ErrorDeDatos` se muestra tal cual (fecha futura, fuera de rango, decimal en Fumar).
- **Primer día de una sala cerrada:** el almacén exige `configurarHabito` (partida y meta) antes del primer registro. Propuesta: en modo "Tu primer día" el modal muestra además un selector **"Tu meta"** (precargado: Fumar 0, Sueño 8 h, Celular 2 h) y usa como punto de partida el valor del día cargado. Al guardar: `configurarHabito(id, { puntoDePartida: valor, meta })` y después `guardarRegistro`. Si partida = meta, se muestra el error del almacén. El onboarding completo (P2.1) puede reemplazar esto después.
- Chips de fecha: subir `CHIPS` de 4 a 5, así los 5 días de la carga en vivo de Fumar (`diasEnVivoFumar`: hace 4 días … hoy) se cargan sin usar "Otra fecha". Verificar que entren en una fila; si no, dos filas.

## 6. Seed de demo y usuario nuevo

- Se usa `generarDatosDemo()` de la rama (spec 06): Fumar en **estado 1** sin datos los últimos 5 días, Sueño en **2**, Celular en **3** con trofeo. Con 2 días cargados en vivo Fumar pasa a 2; con los 5, a 3.
- Consecuencia: en la demo ninguna sala arranca cerrada. El candado se muestra con **"Simular usuario nuevo"**, que pasa a llamar a un método nuevo `almacen.borrarHabito(id)` (borra el hábito y notifica; agregar con test).
- `?demo=1` resetea al seed antes de cada ensayo. Sin parámetro y con datos ya guardados, se respetan los datos guardados.

## Cambios por archivo

| Archivo | Cambio |
|---|---|
| `app/src/datos/*` | Módulo de la rama + `instancia.ts`, `useHabitos.ts`, `borrarHabito` en `almacen.js` |
| `app/tests/*` | Tests de la rama + test de `borrarHabito` |
| `app/tsconfig.app.json` | `allowJs: true` |
| `app/src/demo/useSalas.ts` | Usa `useHabitos()`; `bloqueadas` y `estados` derivados; `reiniciar` → `borrarHabito` |
| `app/src/demo/salas.ts` | Saca `nombre`/`unidad`/`datosIniciales` (vienen del catálogo) |
| `app/src/demo/Carrusel.tsx`, `SalaIso.tsx` | `estados` por sala |
| `app/src/App.tsx`, `debug/SelectorEstado.tsx` | Override por sala activa + botón "Datos" |
| `app/src/demo/datos/ModalDatos.tsx` | Almacén directo, errores, meta en el primer día, cierre al cambiar de estado, 5 chips |
| `app/src/demo/datos/repositorio.ts`, `useRegistros.ts` | Se borran |

## Fuera de alcance

- Sincronizar entre pestañas (evento `storage`): con una sola pestaña en la demo no hace falta.
- Migraciones de versión: si cambia el formato, se sube a `v2` y se arranca de cero.

## Cómo se prueba

- `npm test` en `app/`: módulo de datos + `borrarHabito`.
- A mano: `?demo=1` → Fumar en 1, Sueño en 2, Celular en 3. Cargar 2 días en Fumar → el modal se cierra y la sala anima a 2. Recargar → sigue en 2. "Simular usuario nuevo" → candado; primer día con meta → se abre.
