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

  const navItems = user?.rol === 'Invitado'
    ? [{ label: 'Categorías', href: '#categorias' }, { label: 'Empleos', href: '#ofertas' }, { label: 'Recomendados', href: '#recomendadas' }]
    : user?.rol === 'Colaborador'
      ? [{ label: 'Resumen', href: '#resumen' }, { label: 'Mis ofertas', href: '#ofertas' }]
      : [{ label: 'Resumen', href: '#resumen' }, { label: 'Actividad', href: '#actividad' }]

  return (
    <header className="site-header">
      <Link aria-label="Talento, página principal" className="brand" to={user?.rol === 'Invitado' ? '/guest' : user?.rol === 'Colaborador' ? '/colaborador' : '/admin'}>
        <img alt="" className="brand-logo" src={logoUrl} /><span>talento<span className="brand-dot">.</span></span>
      </Link>
      <nav aria-label="Navegación principal" className="main-nav">
        {navItems.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
      </nav>
      <div className="header-account">
        <span className="account-avatar">{user?.usuario?.charAt(0).toUpperCase() || 'T'}</span>
        <span className="account-name">{user?.usuario || 'Mi cuenta'}</span>
        <button className="logout-button" onClick={handleLogout} type="button">Salir <span>↗</span></button>
      </div>
    </header>
  )
}

export default Navbar
