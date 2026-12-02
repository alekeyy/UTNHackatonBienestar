# Spec 09 — Persistencia y estado de las habitaciones

Declaración, carga y reinicio: [spec 12](12-computadora-y-datos.md).

## 1. Dónde se guarda: `localStorage`, no `sessionStorage`

- `sessionStorage` se borra al cerrar la pestaña: el usuario volvería al otro día y su casa estaría vacía. Para hábitos diarios no sirve.
- `localStorage` sobrevive recargas y reinicios del navegador. Es lo que pide el spec 01 y lo que ya hace `almacen.js`.
- Una sola clave: `casa-habitos:v1`, con un JSON `{ version: 1, habitos: { fumar: { puntoDePartida, meta, trofeoObtenido, registros: { 'YYYY-MM-DD': número } } } }`.
- Si `localStorage` falla (modo privado, bloqueado) el almacén sigue en memoria sin romper. Si la versión no coincide, arranca vacío.
- **El estado 1/2/3 no se guarda**: se deriva cada vez reproduciendo los días en orden (`evaluarHabito`), con la histéresis aplicada paso a paso. Así editar un día pasado da siempre el mismo resultado. Solo `trofeoObtenido` se persiste, porque es permanente.

## 2. Dónde vive el módulo

`app/src/datos/`, en JavaScript con tests en `app/tests/`. Para conectar una base real se cambia el parámetro `storage` de `crearAlmacen`. Lo visual está en `mundo/salas.ts`; nombre, unidad, rangos y validación salen de `HABITOS`.

## 3. Conexión con React

Una única instancia y un hook:

```ts
// app/src/datos/instancia.ts
export const almacen = crearAlmacen()
if (urlPideDemo()) cargarDemo(almacen)

// app/src/datos/useHabitos.ts
let version = 0
almacen.suscribir(() => { version++ })
export function useHabitos(): Record<HabitoId, Habito> {
  const v = useSyncExternalStore(almacen.suscribir, () => version)
  return useMemo(() => Object.fromEntries(almacen.resumen().map((h) => [h.id, h])), [v])
}
```

El contador `version` existe porque `resumen()` crea objetos nuevos en cada llamada y `useSyncExternalStore` necesita un snapshot estable (si no, entra en loop). La suscripción interna debe registrarse **antes** que la de React para que el contador ya haya cambiado cuando React lea.
