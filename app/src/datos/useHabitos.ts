import { useMemo, useSyncExternalStore } from 'react'
import { almacen } from './instancia'

export type HabitoId = 'fumar' | 'celular' | 'sueno'
export type Habito = ReturnType<typeof almacen.calcularEstado>

// resumen() crea objetos nuevos en cada llamada: el snapshot estable es un contador,
// suscripto antes que React para que ya haya cambiado cuando React lo lea.
let version = 0
almacen.suscribir(() => { version++ })

export function useHabitos(): Record<HabitoId, Habito> {
  const v = useSyncExternalStore(almacen.suscribir, () => version)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => Object.fromEntries(almacen.resumen().map((h) => [h.id, h])) as Record<HabitoId, Habito>, [v])
}
