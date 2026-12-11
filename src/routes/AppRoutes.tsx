// Sistema rutas React
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
// Página login pública
import LoginPage from '../pages/LoginPage'
// Página administrado
import AdminPage from '../pages/AdminPage'
// Página invitado
import GuestPage from '../pages/GuestPage'
// Página colaborador
import ColaboratorPage from '../pages/ColaboratorPage'
// Pagina acceso denegado
import UnauthorizedPage from '../pages/UnauthorizedPage'
// Pag 404
import NotFoundPage from '../pages/NotFoundPage'
import PregFrecuentesPage from '../pages/PregFrecuentes'
import EstadisticasPage from '../pages/EstadisticasPage'
// Layout principal
import MainLayout from '../layouts/MainLayout'
// Protección de rutas por sesión y rol
import ProtectedRoute from '../components/ProtectedRoute'

const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Encuentra empleos | Talento',
    description: 'Explora ofertas de empleo y encuentra una oportunidad que vaya contigo.',
  },
  '/login': {
    title: 'Iniciar sesión | Talento',
    description: 'Inicia sesión en Talento para continuar tu búsqueda de empleo.',
  },
  '/guest': {
    title: 'Encuentra empleos | Talento',
    description: 'Explora ofertas de empleo y encuentra una oportunidad que vaya contigo.',
  },
  '/admin': {
    title: 'Gestión de empleos | Talento',
    description: 'Administra las ofertas de empleo publicadas en Talento.',
  },
  '/colaborador': {
    title: 'Panel de colaborador | Talento',
    description: 'Consulta y administra tus oportunidades de empleo en Talento.',
  },
  '/preguntas-frecuentes': {
    title: 'Preguntas frecuentes | Talento',
    description: 'Resuelve tus dudas sobre la búsqueda de empleo y el uso de Talento.',
  },
  '/estadisticas': {
    title: 'Estadísticas | Talento',
    description: 'Consulta los indicadores y gráficos de empleo de Talento.',
  },
  '/unauthorized': {
    title: 'Acceso denegado | Talento',
    description: 'No tienes permiso para acceder a esta sección de Talento.',
  },
  '*': {
    title: 'Página no encontrada | Talento',
    description: 'La página que buscas no existe o ya no está disponible.',
  },
}

const updateMetaTag = (attribute: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.content = content
}

const RouteMetadata = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? pageMetadata['*']
    document.title = metadata.title
    updateMetaTag('name', 'description', metadata.description)
    updateMetaTag('property', 'og:title', metadata.title)
    updateMetaTag('property', 'og:description', metadata.description)
    updateMetaTag('property', 'og:url', new URL(pathname, window.location.origin).href)
  }, [pathname])

  return null
}

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Routes>

        <Route
          path='/login'
          element={<LoginPage />}
        />

        <Route
          element={<MainLayout />}
        >
          <Route index element={<GuestPage />} />
          <Route path='/preguntas-frecuentes' element={<PregFrecuentesPage />} />

          <Route
            path='/estadisticas'
            element={
              <ProtectedRoute allowedRole='Administrador'>
                <EstadisticasPage />
              </ProtectedRoute>
            }
          />

          {/* Proteccion rol admin */}
          <Route
            path='/admin'
            element={
              <ProtectedRoute
                allowedRole='Administrador'
              >
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Proteccion rol invitado */}
          <Route
            path='/guest'
            element={
              <ProtectedRoute
                allowedRole='Invitado'
              >
                <GuestPage />
              </ProtectedRoute>
            }
          />

          {/* Proteccion rol colaborador */}
          <Route
            path='/colaborador'
            element={
              <ProtectedRoute
                allowedRole='Colaborador'
              >
                <ColaboratorPage />
              </ProtectedRoute>
            }
          />

        </Route>

        <Route
          path='/unauthorized'
          element={
            <UnauthorizedPage />
          }
        />

        <Route
          path='*'
          element={<NotFoundPage />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default AppRoutes