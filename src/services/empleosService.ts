import API from './authApi'
import type { Empleo, EmpleoInput } from '../types/empleo'

export const getEmpleos = async (): Promise<Empleo[]> => {
  const { data } = await API.get<Empleo[]>('/empleos.php')
  return data
}

export const crearEmpleo = async (empleo: EmpleoInput) => {
  const { data } = await API.post('/empleos.php', empleo)
  return data
}

export const actualizarEmpleo = async (id: number, empleo: EmpleoInput) => {
  const { data } = await API.put(`/empleos.php?id=${id}`, empleo)
  return data
}

export const eliminarEmpleo = async (id: number) => {
  const { data } = await API.delete(`/empleos.php?id=${id}`)
  return data
}