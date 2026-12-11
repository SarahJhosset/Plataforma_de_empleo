import { useEffect, useMemo, useState } from 'react'
import { getEmpleos } from '../services/empleosService'
import type { Empleo } from '../types/empleo'

const graficos = [
  {
    titulo: 'Panorama de empleos',
    descripcion: 'Resumen visual de las oportunidades disponibles.',
    src: new URL('../imagenes/cuadro-estadistico-1.avif', import.meta.url).href,
    alt: 'Gráfico estadístico del panorama de empleos',
  },
  {
    titulo: 'Actividad de la plataforma',
    descripcion: 'Indicadores de actividad y participación.',
    src: new URL('../imagenes/cuadro-estadistico-2.avif', import.meta.url).href,
    alt: 'Gráfico estadístico de actividad de la plataforma',
  },
  {
    titulo: 'Tendencias de empleo',
    descripcion: 'Vista general de las tendencias representadas.',
    src: new URL('../imagenes/cuadro-estadistico-3.avif', import.meta.url).href,
    alt: 'Gráfico estadístico de tendencias de empleo',
  },
]

const EstadisticasPage = () => {
  const [empleos, setEmpleos] = useState<Empleo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getEmpleos()
      .then(setEmpleos)
      .catch(() => setError('No se pudieron cargar los indicadores. Intenta de nuevo más tarde.'))
      .finally(() => setCargando(false))
  }, [])

  const indicadores = useMemo(() => {
    const empresas = new Set(
      empleos
        .map((empleo) => {
          const empresa = (empleo as Empleo & { empresa?: unknown }).empresa

          if (typeof empresa === 'string') return empresa
          if (empresa && typeof empresa === 'object' && 'nombre' in empresa) {
            return String((empresa as { nombre?: unknown }).nombre ?? '')
          }
          return ''
        })
        .filter(Boolean),
    )

    const modalidades = new Set(
      empleos
        .map((empleo) => (empleo as Empleo & { modalidad?: unknown }).modalidad)
        .filter((modalidad): modalidad is string => typeof modalidad === 'string' && modalidad.length > 0),
    )

    return [
      { etiqueta: 'Ofertas disponibles', valor: empleos.length, color: 'purple'},
      { etiqueta: 'Empresas registradas', valor: empresas.size, color: 'green'},
      { etiqueta: 'Modalidades laborales', valor: modalidades.size, color: 'orange'},
    ]
  }, [empleos])

  return (
    <main className="dashboard-page statistics-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-kicker">DATOS DE TALENTO</span>
          <h1>Estadísticas</h1>
        </div>
        <span className="dashboard-date">Indicadores actualizados al cargar la página</span>
      </div>

      {error && <div className="alert alert--error" role="alert">{error}</div>}
      <section aria-label="Gráficos estadísticos" className="statistics-grid">
        {graficos.map((grafico) => (
          <article className="dashboard-panel statistics-card" key={grafico.src}>
            <div className="dashboard-panel__heading">
              <div>
                <h2>{grafico.titulo}</h2>
                <p>{grafico.descripcion}</p>
              </div>
            </div>
            <img alt={grafico.alt} className="statistics-card__image" loading="lazy" src={grafico.src} />
          </article>
        ))}
      </section>

      <section aria-label="Indicadores de empleo" className="stats-grid stats-grid--employer">
        {indicadores.map((indicador) => (
          <article className="stat-card" key={indicador.etiqueta}>
            <span className={`stat-icon stat-icon--${indicador.color}`} aria-hidden="true"></span>
            <span className="stat-label">{indicador.etiqueta}</span>
            <strong>{cargando ? '—' : indicador.valor}</strong>
            <span className="stat-subtext">{cargando ? 'Cargando datos…' : 'Según las ofertas registradas'}</span>
          </article>
        ))}
      </section>
      
    </main>
  )
}

export default EstadisticasPage