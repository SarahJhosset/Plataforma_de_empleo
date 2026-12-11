import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface LoginFieldErrors {
  usuario?: string
  password?: string
}

const validarUsuario = (value: string) => {
  const usuario = value.trim()
  if (!usuario) return 'El usuario es obligatorio.'
  if (usuario.length < 3) return 'El usuario debe tener al menos 3 caracteres.'
  if (usuario.length > 50) return 'El usuario no puede superar los 50 caracteres.'
  return undefined
}

const validarPassword = (value: string) => {
  if (!value) return 'La contraseña es obligatoria.'
  if (value.length < 8) return 'La contraseña debe tener al menos 8 caracteres.'
  if (value.length > 72) return 'La contraseña no puede superar los 72 caracteres.'
  return undefined
}

const LoginPage = () => {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({})
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const usuarioError = validarUsuario(usuario)
    const passwordError = validarPassword(password)
    setFieldErrors({ usuario: usuarioError, password: passwordError })

    if (usuarioError || passwordError) return

    setIsSubmitting(true)
    try {
      const authenticatedUser = await login(usuario.trim(), password)

      if (!authenticatedUser) {
        setError('No pudimos iniciar sesión. Revisa tu usuario y contraseña e inténtalo de nuevo.')
        return
      }

      switch (authenticatedUser.rol) {
        case 'Administrador':
          navigate('/admin')
          break
        case 'Colaborador':
          navigate('/colaborador')
          break
        case 'Invitado':
          navigate('/')
          break
      }
    } catch {
      setError('No pudimos conectar con el servicio. Inténtalo de nuevo.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-form-wrap">
        <Link className="login-home-link" to="/">← Volver a empleos</Link>
        <h1>Iniciar sesión</h1>
        <p className="login-intro">Ingresa tu usuario y contraseña para continuar.</p>
        <form className="login-form" noValidate onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="usuario">Usuario</label>
            <input
              aria-describedby={fieldErrors.usuario ? 'usuario-error' : undefined}
              aria-invalid={Boolean(fieldErrors.usuario)}
              autoComplete="username"
              id="usuario"
              maxLength={50}
              minLength={3}
              onBlur={() => setFieldErrors((current) => ({ ...current, usuario: validarUsuario(usuario) }))}
              onChange={(event) => {
                const value = event.target.value
                setUsuario(value)
                setError('')
                setFieldErrors((current) => current.usuario
                  ? { ...current, usuario: validarUsuario(value) }
                  : current)
              }}
              placeholder="Usuario"
              required
              value={usuario}
            />
            {fieldErrors.usuario && <p className="login-field-error" id="usuario-error">{fieldErrors.usuario}</p>}
          </div>

          <div className="login-field">
            <label htmlFor="password">Contraseña</label>
            <input
              aria-describedby={fieldErrors.password ? 'password-error' : undefined}
              aria-invalid={Boolean(fieldErrors.password)}
              autoComplete="current-password"
              id="password"
              maxLength={72}
              minLength={8}
              onBlur={() => setFieldErrors((current) => ({ ...current, password: validarPassword(password) }))}
              onChange={(event) => {
                const value = event.target.value
                setPassword(value)
                setError('')
                setFieldErrors((current) => current.password
                  ? { ...current, password: validarPassword(value) }
                  : current)
              }}
              placeholder="Contraseña"
              required
              type="password"
              value={password}
            />
            {fieldErrors.password && <p className="login-field-error" id="password-error">{fieldErrors.password}</p>}
          </div>

          {error && <p className="error" role="alert">{error}</p>}
          <button className="button button--primary login-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Ingresando…' : 'Iniciar sesión'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
