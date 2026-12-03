//centraliza toda la autenticación JWT del sistema.
//para compartir el usuario autenticado y las funciones login/logout en toda la app
// Hooks y tipos de React
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
// Funciones API JWT
import { loginRequest, verifyRequest, logoutRequest } from '../api/authApi'
// Tipo User
import type { LoginResponse, User } from '../types/auth'

// Estructura global del contexto
interface AuthContextProps {
  user: User | null
  loading: boolean
  login: ( usuario: string, password: string) => Promise<User | null>
  logout: () => Promise<void>
}

// Contexto global autenticacion
const AuthContext = createContext({} as AuthContextProps)

// Provider principal JWT
export const AuthProvider = ({ children }: { children: ReactNode }) => {
   // Estado usuario
  const [user, setUser] = useState<User | null>(null)
   // Estado loading
  const [loading, setLoading] = useState(true)
  // Verifica sesión al iniciar app
  useEffect(() => { verificarSesion() }, [])

   // Validar token JWT
  const verificarSesion = async () => {
    // Obtener token
    const token = localStorage.getItem('token')
    // Si no existe token
    if (!token) {
      setLoading(false)
      return
    }

    try {
      // Verificar JWT backend
      const response = await verifyRequest()
      // Guardar usuario valido
      setUser(response.user)
    } catch (error) {
      // Token inválido
      localStorage.removeItem('token')
      setUser(null)
    }
    // Finaliza loading
    setLoading(false)
  }

  // Login usuario
  const login = async (usuario: string,password: string) => {
    try {
      // Consumir login API
      const response: LoginResponse = await loginRequest(usuario,password)
      // Guardar JWT
      localStorage.setItem('token',response.token)
      // Guardar usuario
      setUser(response.user)
      return response.user
    } catch (error) {
      // Login incorrecto
      return null
    }
  }

  // Logout sistema
  const logout = async () => {
    try {
      // Consumir logout API
      await logoutRequest()
    } catch (error) {}
    // Eliminar token JWT
    localStorage.removeItem('token')
    // Limpiar usuario
    setUser(null)
  }

  // Compartir autenticación global
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }} >
      {children}
    </AuthContext.Provider>
  )
}

// Hook/función especial - personalizado autenticacion
export const useAuth = () => useContext(AuthContext)