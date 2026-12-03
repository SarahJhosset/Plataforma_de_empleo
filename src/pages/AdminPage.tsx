const AdminPage = () => {
  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-kicker">CENTRO DE CONTROL</span>
          <h1>Panel de administración</h1>
          <p>Un vistazo a la actividad de talento.</p>
        </div>
        <span className="dashboard-date">Resumen de la plataforma</span>
      </div>
      <section className="stats-grid" aria-label="Indicadores de la plataforma" id="resumen">
        <article className="stat-card"><span className="stat-icon stat-icon--purple">◈</span><span className="stat-label">Ofertas activas</span><strong>1.284</strong><span className="stat-trend">↗ 12% este mes</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--green">♧</span><span className="stat-label">Personas registradas</span><strong>8.642</strong><span className="stat-trend">↗ 18% este mes</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--orange">▧</span><span className="stat-label">Empresas</span><strong>326</strong><span className="stat-trend">↗ 9% este mes</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--blue">✉</span><span className="stat-label">Postulaciones</span><strong>3.918</strong><span className="stat-trend">↗ 23% este mes</span></article>
      </section>
      <section className="dashboard-panel" id="actividad">
        <div className="dashboard-panel__heading"><div><h2>Actividad reciente</h2><p>Lo último que sucede en la plataforma.</p></div><span className="status-pill">En tiempo real <i /></span></div>
        <div className="activity-list">
          <article className="activity-item"><span className="activity-icon activity-icon--purple">＋</span><div><strong>Nueva oferta publicada</strong><p>Product Designer · Nubank</p></div><time>Hace 12 min</time></article>
          <article className="activity-item"><span className="activity-icon activity-icon--green">♧</span><div><strong>Nueva empresa registrada</strong><p>Acme Studio · Diseño</p></div><time>Hace 38 min</time></article>
          <article className="activity-item"><span className="activity-icon activity-icon--orange">↗</span><div><strong>Oferta con alta demanda</strong><p>Frontend Developer · 48 postulaciones</p></div><time>Hace 1 h</time></article>
          <article className="activity-item"><span className="activity-icon activity-icon--blue">✓</span><div><strong>Meta semanal alcanzada</strong><p>Más de 500 nuevas postulaciones</p></div><time>Hace 3 h</time></article>
        </div>
      </section>
    </main>
  )
}

export default AdminPage
