import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const logoUrl = new URL('../imagenes/T_logo.jpg', import.meta.url).href

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const navItems = user?.rol === 'Colaborador'
    ? [{ label: 'Resumen', href: '#resumen' }, { label: 'Mis ofertas', href: '#ofertas' }]
    : user?.rol === 'Administrador'
      ? [{ label: 'Resumen', href: '#resumen' }, { label: 'Actividad', href: '#actividad' }]
      : [
          { label: 'Categorías', href: user ? '#categorias' : '/#categorias' },
          { label: 'Empleos', href: user ? '#ofertas' : '/#ofertas' },
          { label: 'Recomendados', href: user ? '#recomendadas' : '/#recomendadas' },
        ]

  return (
    <header className="site-header">
      <Link aria-label="Talento, página principal" className="brand" to={!user || user.rol === 'Invitado' ? '/' : user.rol === 'Colaborador' ? '/colaborador' : '/admin'}>
        <img alt="" className="brand-logo" src={logoUrl} /><span>talento<span className="brand-dot">.</span></span>
      </Link>
      <nav aria-label="Navegación principal" className="main-nav">
        {navItems.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
        <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
        {user?.rol === 'Administrador' && <Link to="/estadisticas">Estadísticas</Link>}
      </nav>
      {user ? (
        <div className="header-account">
          <span className="account-avatar">{user.usuario.charAt(0).toUpperCase()}</span>
          <span className="account-name">{user.usuario}</span>
          <button className="logout-button" onClick={handleLogout} type="button">Salir <span>↗</span></button>
        </div>
      ) : (
        <Link className="button button--primary" to="/login">Iniciar sesión</Link>
      )}
    </header>
  )
}

export default Navbar
