import { CLAVE_STORAGE, cargarDemo, crearAlmacen, urlPideDemo } from './index.js'

// Única instancia de la app. ?demo=1 la resetea al usuario precargado.
export const almacen = crearAlmacen()
if (urlPideDemo()) cargarDemo(almacen)

// Otra pestaña guardó: se actualiza esta. key null = se borró todo el storage.
window.addEventListener('storage', (e) => { if (e.key === CLAVE_STORAGE || e.key === null) almacen.recargar() })
