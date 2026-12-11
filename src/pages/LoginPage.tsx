import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')

    const authenticatedUser = await login(usuario, password)

    if (!authenticatedUser) {
      setError('No pudimos iniciar sesión. Revisa tu usuario y contraseña.')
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
        navigate('/guest')
        break
    }
  }

  return (
    <main className="login-page">
      <section className="login-form-wrap">
        <h1>Iniciar sesión</h1>
        <p className="login-intro">Ingresa tu usuario y contraseña para continuar.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="usuario">Usuario</label>
          <input autoComplete="username" id="usuario" onChange={(event) => setUsuario(event.target.value)} placeholder="Usuario" required value={usuario} />
          <label htmlFor="password">Contraseña</label>
          <input autoComplete="current-password" id="password" onChange={(event) => setPassword(event.target.value)} placeholder="Contraseña" required type="password" value={password} />
          {error && <p className="error" role="alert">{error}</p>}
          <button className="button button--primary login-submit" type="submit">Iniciar sesión</button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
