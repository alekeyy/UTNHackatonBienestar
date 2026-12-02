// Puerto de datos: la UI solo conoce esta interfaz. Conectar la base = escribir otro adaptador.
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
