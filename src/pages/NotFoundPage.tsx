import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <main className="not-found-page">
    <section aria-labelledby="not-found-title" className="not-found-card">
      <p aria-hidden="true" className="not-found-code">404</p>
      <h1 id="not-found-title">No encontramos esta página</h1>
      <p>Puede que el enlace esté desactualizado o que la página ya no exista.</p>
      <Link className="button button--primary" to="/">Volver al inicio</Link>
    </section>
  </main>
)

export default NotFoundPage
