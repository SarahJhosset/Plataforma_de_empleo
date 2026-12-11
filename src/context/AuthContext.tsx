import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { loginRequest, verifyRequest, logoutRequest } from '../services/authApi'
import type { LoginResponse, User } from '../types/auth'

interface AuthContextProps {
  user: User | null
  loading: boolean
  login: (usuario: string, password: string) => Promise<User | null>
  logout: () => Promise<void>
}

const AuthContext = createContext({} as AuthContextProps)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const response = await verifyRequest()
        setUser(response.user)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    void verificarSesion()
  }, [])

  const login = async (usuario: string, password: string) => {
    try {
      const response: LoginResponse = await loginRequest(usuario, password)
      setUser(response.user)
      return response.user
    } catch {
      return null
    }
  }

  const logout = async () => {
    try {
      await logoutRequest()
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
