import { useCallback, useState } from 'react'
import { crearRepositorioMemoria } from './datos/repositorio'
import type { RepositorioDatos } from './datos/repositorio'
import { useRegistros } from './datos/useRegistros'
import { SALAS } from './salas'
import type { SalaId } from './salas'

// Estado de las salas: cuál está activa, los datos de cada una y si el pop-up de carga está abierto.
export function useSalas() {
  const [indice, setIndice] = useState(0)
  const [modal, setModal] = useState(false)
  const [repos, setRepos] = useState(() =>
    Object.fromEntries(SALAS.map((s) => [s.id, crearRepositorioMemoria(s.datosIniciales)])) as Record<SalaId, RepositorioDatos>)

  // un hook por sala, siempre en el mismo orden
  const datos = { fumar: useRegistros(repos.fumar), sueno: useRegistros(repos.sueno), celular: useRegistros(repos.celular) }
  const bloqueadas = {
    fumar: datos.fumar.registros?.length === 0,
    sueno: datos.sueno.registros?.length === 0,
    celular: datos.celular.registros?.length === 0,
  }

  // debug: deja la sala sin datos, como un usuario nuevo (se vuelve a cerrar)
  const reiniciar = useCallback((id: SalaId) => setRepos((r) => ({ ...r, [id]: crearRepositorioMemoria() })), [])

  return { indice, setIndice, modal, setModal, datos, bloqueadas, reiniciar }
}
