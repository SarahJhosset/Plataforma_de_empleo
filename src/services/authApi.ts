import axios from 'axios'
import type { LoginResponse } from '../types/auth'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const loginRequest = async (usuario: string, password: string): Promise<LoginResponse> => {
  const response = await API.post<LoginResponse>('/login.php', { usuario, password })
  return response.data
}

export const verifyRequest = async (): Promise<{ success: true; user: LoginResponse['user'] }> => {
  const response = await API.get<{ success: true; user: LoginResponse['user'] }>('/verify.php')
  return response.data
}

export const logoutRequest = async () => {
  const response = await API.post('/logout.php')
  return response.data
}

export default API