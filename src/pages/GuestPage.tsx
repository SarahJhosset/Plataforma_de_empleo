import { useMemo, useState } from 'react'

type Job = {
  id: number
  title: string
  company: string
  location: string
  category: string
  type: string
  salary: string
  posted: string
  initials: string
  color: string
  featured?: boolean
}

const categories = [
  { name: 'Tecnología', icon: '⌘', count: 248 },
  { name: 'Marketing', icon: '✳', count: 126 },
  { name: 'Diseño', icon: '◈', count: 84 },
  { name: 'Finanzas', icon: '↗', count: 73 },
  { name: 'Recursos humanos', icon: '♧', count: 52 },
  { name: 'Ventas', icon: '◉', count: 98 },
]

const jobs: Job[] = [
  {
    id: 1,
    title: 'Product Designer',
    company: 'Nubank',
    location: 'Remoto · Latinoamérica',
    category: 'Diseño',
    type: 'Tiempo completo',
    salary: '$2.500 – $3.800 / mes',
    posted: 'Hace 2 horas',
    initials: 'N',
    color: 'violet',
    featured: true,
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Mercado Libre',
    location: 'Buenos Aires, Argentina',
    category: 'Tecnología',
    type: 'Tiempo completo',
    salary: '$3.000 – $4.500 / mes',
    posted: 'Hace 5 horas',
    initials: 'M',
    color: 'yellow',
    featured: true,
  },
  {
    id: 3,
    title: 'Especialista en Marketing Digital',
    company: 'NotCo',
    location: 'Remoto · Latinoamérica',
    category: 'Marketing',
    type: 'Híbrido',
    salary: '$1.800 – $2.600 / mes',
    posted: 'Ayer',
    initials: 'n',
    color: 'green',
  },
  {
    id: 4,
    title: 'Analista de datos',
    company: 'Rappi',
    location: 'Ciudad de México, México',
    category: 'Tecnología',
    type: 'Tiempo completo',
    salary: '$2.200 – $3.200 / mes',
    posted: 'Ayer',
    initials: 'r',
    color: 'orange',
  },
  {
    id: 5,
    title: 'Analista financiero',
    company: 'Kavak',
    location: 'Remoto · México',
    category: 'Finanzas',
    type: 'Tiempo completo',
    salary: '$2.000 – $2.900 / mes',
    posted: 'Hace 2 días',
    initials: 'K',
    color: 'blue',
  },
  {
    id: 6,
    title: 'Talent Acquisition Partner',
    company: 'Globant',
    location: 'Santiago, Chile',
    category: 'Recursos humanos',
    type: 'Híbrido',
    salary: '$1.900 – $2.700 / mes',
    posted: 'Hace 3 días',
    initials: 'G',
    color: 'pink',
  },
]

const GuestPage = () => {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [savedJobs, setSavedJobs] = useState<number[]>([])

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const normalizedLocation = location.trim().toLowerCase()

    return jobs.filter((job) => {
      const matchesQuery =
        !normalizedQuery ||
        `${job.title} ${job.company} ${job.category}`.toLowerCase().includes(normalizedQuery)
      const matchesLocation =
        !normalizedLocation || job.location.toLowerCase().includes(normalizedLocation)
      const matchesCategory = activeCategory === 'Todas' || job.category === activeCategory

      return matchesQuery && matchesLocation && matchesCategory
    })
  }, [activeCategory, location, query])

  const recommendedJobs = jobs.filter((job) => job.featured)

  const toggleSaved = (jobId: number) => {
    setSavedJobs((current) =>
      current.includes(jobId)
        ? current.filter((savedJobId) => savedJobId !== jobId)
        : [...current, jobId],
    )
  }

  const renderJob = (job: Job) => (
    <article className="job-card" key={job.id}>
      <div className={`company-mark company-mark--${job.color}`}>{job.initials}</div>
      <div className="job-card__main">
        <div className="job-card__heading">
          <div>
            <p className="job-company">{job.company}</p>
            <h3>{job.title}</h3>
          </div>
          <button
            aria-label={savedJobs.includes(job.id) ? 'Quitar de guardados' : 'Guardar oferta'}
            aria-pressed={savedJobs.includes(job.id)}
            className={`save-job${savedJobs.includes(job.id) ? ' save-job--active' : ''}`}
            onClick={() => toggleSaved(job.id)}
            type="button"
          >
            {savedJobs.includes(job.id) ? '♥' : '♡'}
          </button>
        </div>
        <div className="job-meta">
          <span>⌖ {job.location}</span>
          <span>◷ {job.type}</span>
        </div>
        <div className="job-card__footer">
          <span className="salary">{job.salary}</span>
          <span className="job-posted">{job.posted}</span>
        </div>
      </div>
    </article>
  )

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
            {['Remoto', 'Diseñador UX', 'Desarrollador'].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term === 'Diseñador UX' ? 'diseño' : term === 'Desarrollador' ? 'developer' : '')}
                type="button"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-note hero-note--top"><span className="hero-note__icon">✦</span><span><strong>Tu talento</strong><small>merece más</small></span></div>
          <div className="hero-illustration">
            <div className="hero-illustration__sun" />
            <div className="hero-illustration__person">
              <div className="person-head" />
              <div className="person-body" />
              <div className="person-arm" />
            </div>
            <div className="hero-illustration__plant"><i /><i /><i /></div>
            <div className="hero-illustration__steps" />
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
        <div className="listing-toolbar">
          <div className="filter-chips" aria-label="Filtrar por categoría">
            {['Todas', ...categories.map((category) => category.name)].map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className={`filter-chip${activeCategory === category ? ' filter-chip--active' : ''}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        {filteredJobs.length > 0 ? (
          <div className="job-list">{filteredJobs.map(renderJob)}</div>
        ) : (
          <div className="empty-state"><span>⌕</span><h3>No encontramos ofertas con esos filtros</h3><p>Prueba otra palabra o categoría para descubrir nuevas oportunidades.</p><button className="button button--outline" onClick={() => { setQuery(''); setLocation(''); setActiveCategory('Todas') }} type="button">Limpiar filtros</button></div>
        )}
        {filteredJobs.length > 0 && <button className="button button--outline load-more" onClick={() => { setQuery(''); setLocation(''); setActiveCategory('Todas') }} type="button">Ver todas las ofertas <span>→</span></button>}
      </section>

      <section className="career-cta">
        <div><span className="section-kicker">TU SIGUIENTE CAPÍTULO</span><h2>El talento eres tú.<br />Las posibilidades, infinitas.</h2><p>Tu próxima gran oportunidad puede estar a un clic.</p></div>
        <a className="button button--light" href="#ofertas">Encuentra tu empleo <span>→</span></a>
        <span className="career-cta__spark" aria-hidden="true">✳</span>
      </section>
      <footer className="site-footer"><a className="footer-brand" href="#top"><span className="brand-mark">t</span> talento<span className="brand-dot">.</span></a><span>Un mejor trabajo puede cambiarlo todo.</span><span>© 2025 talento. Hecho para crecer.</span></footer>
    </main>
  )
}

export default GuestPage
