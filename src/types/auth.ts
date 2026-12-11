// Usuario autenticado
export interface User {
  id: number
  usuario: string
  rol: 'Administrador' | 'Colaborador' | 'Invitado'
}
// Roles permitidos en el sistema

// Respuesta del inicio de sesión basado en cookie de sesión
export interface LoginResponse {
  success: boolean
  user: User
}