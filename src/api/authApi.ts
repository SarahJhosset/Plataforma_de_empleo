// Librería HTTP para consumir APIs
import axios from 'axios'
import type { LoginResponse } from '../types/auth'

// Instancia principal de Axios
const API = axios.create({
  baseURL: 'https://libreriamanitas.com/apilogin',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para enviar JWT automáticamente
API.interceptors.request.use((config) => {
  // Obtiene token guardado
  const token = localStorage.getItem('token')
  // Si existe token
  if (token) {
  // Agrega el token a la cabecera HTTP para identificarse ante el servidor
    config.headers.Authorization = `Bearer ${token}`
  }
  // Continuar petición
  return config
})

// Login del usuario
export const loginRequest = async ( usuario: string, password: string): Promise<LoginResponse> => {
  // POST hacia login.php
  const response = await API.post<LoginResponse>(
    '/login.php',
    {
      usuario,
      password
    }
  )
  // Retorna respuesta JWT
  return response.data
}

// Verificar sesión JWT
export const verifyRequest = async () => {
  const response = await API.get('/verify.php')
  // Retorna usuario validado
  return response.data
}

// Logout del sistema
export const logoutRequest = async () => {
  const response = await API.get('/logout.php')
  // Retorna respuesta logout
  return response.data
}

// Exporta instancia Axios
export default API