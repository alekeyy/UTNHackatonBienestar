// Puerto de datos: el modal solo conoce esta interfaz. Conectar la base = escribir otro adaptador.
export interface Registro {
  fecha: string // YYYY-MM-DD, un número por día
  valor: number
}

export interface RepositorioDatos {
  listar(): Promise<Registro[]> // más reciente primero
  guardar(r: Registro): Promise<void> // misma fecha = edita
}

export const hoy = (atras = 0) => new Date(Date.now() - atras * 864e5).toLocaleDateString('sv') // 'sv' => YYYY-MM-DD local

export function crearRepositorioMemoria(inicial: Registro[] = []): RepositorioDatos {
  const filas = new Map(inicial.map((r) => [r.fecha, r]))
  return {
    listar: async () => [...filas.values()].sort((a, b) => b.fecha.localeCompare(a.fecha)),
    guardar: async (r) => void filas.set(r.fecha, r),
  }
}

// datos de mentira para ver cómo queda la lista
export const repositorioDemo = crearRepositorioMemoria(
  [12, 10, 11, 8, 9, 6, 5].map((valor, i) => ({ fecha: hoy(i + 1), valor })),
)
