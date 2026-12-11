//Protege rutas privadas del sistema.
// Controla la sesión y el rol requerido para cada ruta.
// Redirección entre rutas
import { Navigate } from 'react-router-dom'
// Tipo React para componentes hijos
import { ReactNode } from 'react'
// Hook autenticación global
import { useAuth } from '../context/AuthContext'
import type { User } from '../types/auth'

// Props del componente
interface Props { children: ReactNode; allowedRole?: User['rol'] }

// Componente protección rutas
const ProtectedRoute = ({ children, allowedRole }: Props) => {
   // Usuario y estado loading
  const { user, loading } = useAuth()
   // Esperando validación de sesión
  if (loading) {
    return <h2>Cargando...</h2>
  }

  // Si no existe usuario redirige al login
  if (!user) {
    return <Navigate to='/login' />
  }

  // Validación de roles
  if (allowedRole && user.rol !== allowedRole) {
    // Acceso denegado
    return (<Navigate to='/unauthorized' />)
  }
  // Permite acceso ruta
  return children
}

// Exporta componente protegido
export default ProtectedRoute