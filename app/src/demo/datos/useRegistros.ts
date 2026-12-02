import { useCallback, useEffect, useState } from 'react'
import type { Registro, RepositorioDatos } from './repositorio'

// registros === null mientras carga (así no se muestra el candado por un instante); [] = usuario sin datos.
export function useRegistros(repo: RepositorioDatos) {
  const [registros, setRegistros] = useState<Registro[] | null>(null)

  useEffect(() => {
    let vivo = true
    void repo.listar().then((r) => { if (vivo) setRegistros(r) })
    return () => { vivo = false }
  }, [repo])

  const guardar = useCallback(async (r: Registro) => {
    await repo.guardar(r)
    setRegistros(await repo.listar())
  }, [repo])

  return { registros, guardar }
}
