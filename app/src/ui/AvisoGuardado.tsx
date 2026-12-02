import { almacen } from '../datos/instancia'

export function AvisoGuardado() {
  if (!almacen.sePierdeAlRecargar()) return null
  return <p className="error aviso-guardado" role="alert">No pudimos guardar en este navegador. Si cerrás o recargás, se pierde lo que cargaste.</p>
}
