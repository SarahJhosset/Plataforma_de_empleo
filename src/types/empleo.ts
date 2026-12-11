export const CATEGORIAS = ['Tecnología', 'Marketing', 'Diseño', 'Finanzas', 'Recursos humanos', 'Ventas'] as const
export const MODALIDADES = ['Remoto', 'Híbrido', 'Presencial'] as const

export interface Empleo {
  id: number
  titulo: string
  empresa: string
  ubicacion: string
  categoria: string
  modalidad: string
  salario_min: number
  salario_max: number
}

export type EmpleoInput = Omit<Empleo, 'id'>