import { cargarDemo, crearAlmacen, urlPideDemo } from './index.js'

// Única instancia de la app. ?demo=1 la resetea al usuario precargado.
export const almacen = crearAlmacen()
if (urlPideDemo()) cargarDemo(almacen)
