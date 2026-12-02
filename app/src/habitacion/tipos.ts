export type Estado = 1 | 2 | 3

export interface AmbienteEstado {
  paredes: string
  piso: string
  luzAmbiente: { color: string; intensidad: number }
  luzPrincipal: { color: string; intensidad: number; posicion: [number, number, number] }
  niebla: { color: string; densidad: number } // densidad 0 = sin niebla
  ventana: { apertura: number; cielo: string } // apertura 0 cerrada .. 1 abierta
}

export interface PropConfig {
  id: string
  modelo: string // ruta GLB, o 'primitiva:<nombre>' (ver Primitivas.tsx)
  posicion: [number, number, number]
  rotacion?: [number, number, number]
  escala?: number
  estados: Estado[] // en qué estados se ve
}

export interface ConfigHabitacion {
  id: 'fumar' | 'sueno' | 'celular'
  dimensiones: { ancho: number; alto: number; profundidad: number } // metros
  ambiente: Record<Estado, AmbienteEstado>
  props: PropConfig[]
  humo?: Record<Estado, number> // densidad de la capa de humo por estado, 0 = nada .. 1 = máxima
}
