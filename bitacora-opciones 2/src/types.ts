
export type Operacion = {
  id?: string
  fechaInicio: string
  fechaVencimiento: string
  fechaCierre?: string
  ticker: string
  estrategia: string
  acciones: number
  strike: number
  primaRecibida: number
  comision: number
  costoCierre: number
  estado: 'Abierta' | 'Cerrada' | 'Asignada' | 'Vencida'
  precioCierre?: number
  notas?: string
}

export type KPI = {
  primas: number
  costos: number
  neto: number
  totalOps: number
  roiGeneral: number
}
