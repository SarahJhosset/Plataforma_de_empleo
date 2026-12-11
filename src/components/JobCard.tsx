import type { Empleo } from '../types/empleo'

const COLORES = ['violet', 'yellow', 'green', 'orange', 'blue', 'pink']

interface Props {
  empleo: Empleo
  guardado: boolean
  onToggle: (id: number) => void
}

const formato = (n: number) => Number(n).toLocaleString('es')

const JobCard = ({ empleo, guardado, onToggle }: Props) => (
  <article className="job-card">
    <div className={`company-mark company-mark--${COLORES[empleo.id % COLORES.length]}`}>
      {empleo.empresa.charAt(0).toUpperCase()}
    </div>
    <div className="job-card__main">
      <div className="job-card__heading">
        <div>
          <p className="job-company">{empleo.empresa}</p>
          <h3>{empleo.titulo}</h3>
        </div>
        <button
          aria-label={guardado ? 'Quitar de guardados' : 'Guardar oferta'}
          aria-pressed={guardado}
          className={`save-job${guardado ? ' save-job--active' : ''}`}
          onClick={() => onToggle(empleo.id)}
          type="button"
        >
          {guardado ? '♥' : '♡'}
        </button>
      </div>
      <div className="job-meta">
        <span>⌖ {empleo.ubicacion}</span>
        <span>◷ {empleo.modalidad}</span>
        <span>◈ {empleo.categoria}</span>
      </div>
      <div className="job-card__footer">
        <span className="salary">${formato(empleo.salario_min)} – ${formato(empleo.salario_max)} / mes</span>
      </div>
    </div>
  </article>
)

export default JobCard