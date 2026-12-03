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
      <section className="login-promo">
        <a aria-label="Talento, inicio" className="brand brand--light" href="/">
          <span className="brand-mark">t</span><span>talento<span className="brand-dot">.</span></span>
        </a>
        <div className="login-promo__content">
          <span className="eyebrow"><span className="eyebrow-dot" /> OPORTUNIDADES PARA CRECER</span>
          <h1>Tu próximo<br />gran paso<br /><span>empieza aquí.</span></h1>
          <p>Unimos personas con talento y equipos que están cambiando el futuro.</p>
        </div>
        <div className="login-promo__quote"><span>“</span><p>El lugar correcto puede transformar todo lo que viene.</p><small>Más de 8.000 personas ya encontraron el suyo.</small></div>
        <div className="login-promo__art" aria-hidden="true"><div className="promo-orb" /><div className="promo-sun" /><div className="promo-person"><i /><b /></div><div className="promo-steps" /></div>
        <span className="login-promo__footer">Tu talento merece un buen lugar.</span>
      </section>
      <section className="login-form-side">
        <div className="login-form-wrap">
          <span className="login-welcome">QUÉ BUENO TENERTE AQUÍ</span>
          <h2>Bienvenido de vuelta<span className="brand-dot">.</span></h2>
          <p className="login-intro">Ingresa a tu cuenta y sigue construyendo tu camino.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="usuario">Usuario</label>
            <input autoComplete="username" id="usuario" onChange={(event) => setUsuario(event.target.value)} placeholder="Tu nombre de usuario" required value={usuario} />
            <label htmlFor="password">Contraseña</label>
            <input autoComplete="current-password" id="password" onChange={(event) => setPassword(event.target.value)} placeholder="Ingresa tu contraseña" required type="password" value={password} />
            {error && <p className="error" role="alert">{error}</p>}
            <button className="button button--primary login-submit" type="submit">Ingresar a mi cuenta <span>→</span></button>
          </form>
          <div className="login-help"><span className="login-help__icon">✦</span><span>¿Primera vez por aquí?<br /><small>Conversa con tu equipo para crear tu cuenta.</small></span></div>
          <p className="login-terms">Al continuar, aceptas nuestros términos de servicio y política de privacidad.</p>
        </div>
        <span className="login-form-side__footer">© 2025 talento. Todos los derechos reservados.</span>
      </section>
    </main>
  )
}

export default LoginPage
