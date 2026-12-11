import { useEffect, useMemo, useState } from 'react'
import JobCard from '../components/JobCard'
import { getEmpleos } from '../services/empleosService'
import { CATEGORIAS } from '../types/empleo'
import type { Empleo } from '../types/empleo'

const homeImageUrl = new URL('../imagenes/foto_pantalla_inicio.jfif', import.meta.url).href
const logoUrl = new URL('../imagenes/T_logo.jpg', import.meta.url).href
const ICONOS = ['⌘', '✳', '◈', '↗', '♧', '◉']

const GuestPage = () => {
  const [empleos, setEmpleos] = useState<Empleo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [savedJobs, setSavedJobs] = useState<number[]>([])

  useEffect(() => {
    getEmpleos()
      .then(setEmpleos)
      .catch(() => setError('No se pudieron cargar las ofertas. Intenta de nuevo más tarde.'))
      .finally(() => setCargando(false))
  }, [])

  const categories = CATEGORIAS.map((name, i) => ({
    name,
    icon: ICONOS[i],
    count: empleos.filter((e) => e.categoria === name).length,
  }))

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase()
    const l = location.trim().toLowerCase()
    return empleos.filter((job) => {
      const matchesQuery = !q || `${job.titulo} ${job.empresa} ${job.categoria}`.toLowerCase().includes(q)
      const matchesLocation = !l || `${job.ubicacion} ${job.modalidad}`.toLowerCase().includes(l)
      const matchesCategory = activeCategory === 'Todas' || job.categoria === activeCategory
      return matchesQuery && matchesLocation && matchesCategory
    })
  }, [empleos, activeCategory, location, query])

  const recommendedJobs = empleos.slice(0, 2)

  const toggleSaved = (jobId: number) => {
    setSavedJobs((current) =>
      current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId],
    )
  }

  const renderJob = (job: Empleo) => (
    <JobCard key={job.id} empleo={job} guardado={savedJobs.includes(job.id)} onToggle={toggleSaved} />
  )

  const limpiarFiltros = () => { setQuery(''); setLocation(''); setActiveCategory('Todas') }

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero__content">
          <span className="eyebrow"><span className="eyebrow-dot" /> TU PRÓXIMO PASO EMPIEZA AQUÍ</span>
          <h1>El trabajo que buscas.<br /><span>La vida que quieres.</span></h1>
          <p>Conectamos tu talento con oportunidades que sí van contigo.</p>
          <form
            className="search-bar"
            onSubmit={(event) => {
              event.preventDefault()
              document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                aria-label="Puesto, empresa o palabra clave"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Puesto, empresa o palabra clave"
                value={query}
              />
            </label>
            <span className="search-divider" />
            <label className="search-field search-field--location">
              <span aria-hidden="true">⌖</span>
              <input
                aria-label="Ciudad o modalidad"
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Ciudad o modalidad"
                value={location}
              />
            </label>
            <button className="button button--primary search-submit" type="submit">Buscar empleos <span>→</span></button>
          </form>
          <div className="popular-searches">
            <span>Búsquedas populares:</span>
            {[
              { label: 'Remoto', q: '', l: 'remoto' },
              { label: 'Diseñador UX', q: 'diseñ', l: '' },
              { label: 'Desarrollador', q: 'desarrollador', l: '' },
            ].map((term) => (
              <button
                key={term.label}
                onClick={() => { setQuery(term.q); setLocation(term.l) }}
                type="button"
              >
                {term.label}
              </button>
            ))}
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-note hero-note--top"><span className="hero-note__icon">✦</span><span><strong>Tu talento</strong><small>merece más</small></span></div>
          <div className="hero-illustration">
            <img alt="" className="hero-illustration__image" src={homeImageUrl} />
          </div>
          <div className="hero-note hero-note--bottom"><span className="hero-note__check">✓</span><span><strong>+2.400</strong><small>nuevas oportunidades</small></span></div>
          <div className="hero-sparkle hero-sparkle--one">✳</div>
          <div className="hero-sparkle hero-sparkle--two">✦</div>
        </div>
      </section>

      <div className="trust-strip">
        <span>Talento y grandes equipos se encuentran aquí</span>
        <div className="trust-logos"><strong>◈ nu</strong><strong className="trust-mercado">mercado libre</strong><strong className="trust-globant">globant</strong><strong className="trust-rappi">Rappi</strong><strong className="trust-notco">NotCo</strong></div>
      </div>

      <section className="content-section category-section" id="categorias">
        <div className="section-heading">
          <div><span className="section-kicker">ENCUENTRA TU LUGAR</span><h2>Explora por categoría</h2></div>
          <button className="text-link" onClick={() => setActiveCategory('Todas')} type="button">Ver todas las categorías <span>→</span></button>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <button
              aria-pressed={activeCategory === category.name}
              className={`category-card${activeCategory === category.name ? ' category-card--active' : ''}`}
              key={category.name}
              onClick={() => {
                setActiveCategory(activeCategory === category.name ? 'Todas' : category.name)
                document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' })
              }}
              type="button"
            >
              <span className={`category-icon category-icon--${index + 1}`}>{category.icon}</span>
              <span className="category-card__text"><strong>{category.name}</strong><small>{category.count} empleos</small></span>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="content-section recommended-section" id="recomendadas">
        <div className="section-heading">
          <div><span className="section-kicker">SELECCIONADAS PARA TI</span><h2>Ofertas recomendadas <span className="heading-sparkle">✳</span></h2><p className="section-description">Oportunidades destacadas para dar el siguiente paso.</p></div>
          <a className="text-link" href="#ofertas">Explorar ofertas <span>→</span></a>
        </div>
        <div className="job-grid job-grid--recommended">
          {recommendedJobs.map(renderJob)}
        </div>
      </section>

      <section className="content-section listings-section" id="ofertas">
        <div className="section-heading">
          <div><span className="section-kicker">OPORTUNIDADES RECIENTES</span><h2>Empleos para ti</h2><p className="section-description">Vacantes nuevas de equipos que quieren conocerte.</p></div>
          <span className="results-count">{filteredJobs.length} ofertas disponibles</span>
        </div>
        {cargando ? (
          <p>Cargando ofertas...</p>
        ) : error ? (
          <div className="alert alert--error" role="alert"><span>{error}</span></div>
        ) : filteredJobs.length > 0 ? (
          <>
            <div className="job-list">{filteredJobs.map(renderJob)}</div>
            <button className="button button--outline load-more" onClick={limpiarFiltros} type="button">Ver todas las ofertas <span>→</span></button>
          </>
        ) : (
          <div className="empty-state"><span>⌕</span><h3>No encontramos ofertas con esos filtros</h3><p>Prueba otra palabra o categoría para descubrir nuevas oportunidades.</p><button className="button button--outline" onClick={limpiarFiltros} type="button">Limpiar filtros</button></div>
        )}
      </section>

      <section className="career-cta">
        <div><span className="section-kicker">TU SIGUIENTE CAPÍTULO</span><h2>El talento eres tú.<br />Las posibilidades, infinitas.</h2><p>Tu próxima gran oportunidad puede estar a un clic.</p></div>
        <a className="button button--light" href="#ofertas">Encuentra tu empleo <span>→</span></a>
        <span className="career-cta__spark" aria-hidden="true">✳</span>
      </section>
      <footer className="site-footer"><a className="footer-brand" href="#top"><img alt="" className="brand-logo" src={logoUrl} /> talento<span className="brand-dot">.</span></a><span>Un mejor trabajo puede cambiarlo todo.</span><span>© 2025 talento. Hecho para crecer.</span></footer>
    </main>
  )
}

export default GuestPage
