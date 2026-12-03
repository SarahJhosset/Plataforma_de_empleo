import { useState } from 'react'

const ColaboratorPage = () => {
  const [showForm, setShowForm] = useState(false)

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-kicker">ESPACIO PARA EMPRESAS</span>
          <h1>Encuentra a tu próximo talento</h1>
          <p>Publica oportunidades y conecta con personas que quieren crecer contigo.</p>
        </div>
        <button className="button button--primary" onClick={() => setShowForm(!showForm)} type="button">{showForm ? 'Cerrar formulario' : '+ Publicar empleo'}</button>
      </div>
      {showForm && (
        <form className="publish-form" onSubmit={(event) => { event.preventDefault(); setShowForm(false) }}>
          <div className="dashboard-panel__heading"><div><h2>Publica una nueva oportunidad</h2><p>Completa la información para preparar tu oferta.</p></div></div>
          <div className="publish-form__grid">
            <label>Título del puesto<input placeholder="Ej. Diseñador/a de producto" required /></label>
            <label>Área de empleo<select defaultValue=""><option disabled value="">Selecciona un área</option><option>Tecnología</option><option>Marketing</option><option>Diseño</option><option>Finanzas</option><option>Recursos humanos</option><option>Ventas</option></select></label>
            <label>Modalidad<select defaultValue=""><option disabled value="">Selecciona modalidad</option><option>Remoto</option><option>Híbrido</option><option>Presencial</option></select></label>
            <label>Ubicación<input placeholder="Ciudad, país o remoto" required /></label>
          </div>
          <button className="button button--primary" type="submit">Guardar borrador <span>→</span></button>
          <p className="form-note">La oferta quedará como borrador para revisión antes de publicarse.</p>
        </form>
      )}
      <section className="stats-grid stats-grid--employer" aria-label="Resumen de ofertas" id="resumen">
        <article className="stat-card"><span className="stat-icon stat-icon--purple">◈</span><span className="stat-label">Ofertas publicadas</span><strong>12</strong><span className="stat-subtext">3 activas ahora</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--green">♧</span><span className="stat-label">Postulaciones recibidas</span><strong>86</strong><span className="stat-trend">↗ 14 nuevas esta semana</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--orange">◷</span><span className="stat-label">En revisión</span><strong>24</strong><span className="stat-subtext">Candidaturas por revisar</span></article>
      </section>
      <section className="dashboard-panel" id="ofertas">
        <div className="dashboard-panel__heading"><div><h2>Tus ofertas de empleo</h2><p>Gestiona tus vacantes y revisa sus candidaturas.</p></div><button className="text-link" type="button">Ver todas <span>→</span></button></div>
        <div className="employer-jobs">
          <article className="employer-job"><div className="company-mark company-mark--violet">A</div><div className="employer-job__info"><strong>Diseñador/a de producto</strong><span>Remoto · Diseño · Publicada hace 2 días</span></div><span className="job-status job-status--active">Activa</span><div className="applicant-count"><strong>18</strong><span>postulaciones</span></div><button aria-label="Ver postulaciones de Diseñador de producto" className="row-arrow" type="button">→</button></article>
          <article className="employer-job"><div className="company-mark company-mark--blue">A</div><div className="employer-job__info"><strong>Desarrollador/a frontend</strong><span>Híbrido · Tecnología · Publicada hace 5 días</span></div><span className="job-status job-status--active">Activa</span><div className="applicant-count"><strong>32</strong><span>postulaciones</span></div><button aria-label="Ver postulaciones de Desarrollador frontend" className="row-arrow" type="button">→</button></article>
          <article className="employer-job"><div className="company-mark company-mark--green">A</div><div className="employer-job__info"><strong>Especialista de marketing</strong><span>Remoto · Marketing · Publicada hace 1 semana</span></div><span className="job-status job-status--review">En revisión</span><div className="applicant-count"><strong>9</strong><span>postulaciones</span></div><button aria-label="Ver postulaciones de Especialista de marketing" className="row-arrow" type="button">→</button></article>
        </div>
      </section>
    </main>
  )
}

export default ColaboratorPage
