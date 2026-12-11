import { FormEvent, useState } from 'react'
import { CATEGORIAS, MODALIDADES } from '../types/empleo'
import type { Empleo, EmpleoInput } from '../types/empleo'

interface Props {
  empleo: Empleo | null            // null = crear, objeto = editar
  onSubmit: (data: EmpleoInput) => Promise<void>
  onCancel: () => void
}

type Campos = {
  titulo: string; empresa: string; ubicacion: string
  categoria: string; modalidad: string
  salario_min: string; salario_max: string
}
type Errores = Partial<Record<keyof Campos, string>>

const validar = (v: Campos): Errores => {
  const e: Errores = {}
  if (!v.titulo.trim()) e.titulo = 'El título es obligatorio.'
  else if (v.titulo.trim().length < 5) e.titulo = 'Mínimo 5 caracteres.'

  if (!v.empresa.trim()) e.empresa = 'La empresa es obligatoria.'
  else if (v.empresa.trim().length < 2) e.empresa = 'Mínimo 2 caracteres.'

  if (!v.ubicacion.trim()) e.ubicacion = 'La ubicación es obligatoria.'
  else if (v.ubicacion.trim().length < 3) e.ubicacion = 'Mínimo 3 caracteres.'

  if (!v.categoria) e.categoria = 'Selecciona una categoría.'
  if (!v.modalidad) e.modalidad = 'Selecciona una modalidad.'

  const min = Number(v.salario_min)
  const max = Number(v.salario_max)
  if (v.salario_min === '') e.salario_min = 'El salario mínimo es obligatorio.'
  else if (isNaN(min) || min <= 0) e.salario_min = 'Ingresa un número mayor a 0.'

  if (v.salario_max === '') e.salario_max = 'El salario máximo es obligatorio.'
  else if (isNaN(max) || max <= 0) e.salario_max = 'Ingresa un número mayor a 0.'
  else if (!e.salario_min && max < min) e.salario_max = 'Debe ser mayor o igual al mínimo.'

  return e
}

const EmpleoForm = ({ empleo, onSubmit, onCancel }: Props) => {
  const [valores, setValores] = useState<Campos>({
    titulo: empleo?.titulo ?? '',
    empresa: empleo?.empresa ?? '',
    ubicacion: empleo?.ubicacion ?? '',
    categoria: empleo?.categoria ?? '',
    modalidad: empleo?.modalidad ?? '',
    salario_min: empleo ? String(empleo.salario_min) : '',
    salario_max: empleo ? String(empleo.salario_max) : '',
  })
  const [errores, setErrores] = useState<Errores>({})
  const [guardando, setGuardando] = useState(false)

  const cambiar = (campo: keyof Campos, valor: string) =>
    setValores((actual) => ({ ...actual, [campo]: valor }))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nuevos = validar(valores)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setGuardando(true)
    await onSubmit({
      titulo: valores.titulo.trim(),
      empresa: valores.empresa.trim(),
      ubicacion: valores.ubicacion.trim(),
      categoria: valores.categoria,
      modalidad: valores.modalidad,
      salario_min: Number(valores.salario_min),
      salario_max: Number(valores.salario_max),
    })
    setGuardando(false)
  }

  const error = (campo: keyof Campos) =>
    errores[campo] ? <span className="field-error" id={`${campo}-error`} role="alert">{errores[campo]}</span> : null
  const aria = (campo: keyof Campos) => ({
    'aria-invalid': !!errores[campo],
    'aria-describedby': errores[campo] ? `${campo}-error` : undefined,
  })

  return (
    <form className="publish-form" noValidate onSubmit={handleSubmit}>
      <div className="dashboard-panel__heading">
        <div>
          <h2>{empleo ? 'Editar empleo' : 'Nuevo empleo'}</h2>
          <p>Todos los campos son obligatorios.</p>
        </div>
      </div>
      <div className="publish-form__grid">
        <label htmlFor="titulo">Título del puesto
          <input id="titulo" value={valores.titulo} onChange={(e) => cambiar('titulo', e.target.value)} placeholder="Ej. Diseñador/a de producto" {...aria('titulo')} />
          {error('titulo')}
        </label>
        <label htmlFor="empresa">Empresa
          <input id="empresa" value={valores.empresa} onChange={(e) => cambiar('empresa', e.target.value)} placeholder="Ej. Nubank" {...aria('empresa')} />
          {error('empresa')}
        </label>
        <label htmlFor="categoria">Categoría
          <select id="categoria" value={valores.categoria} onChange={(e) => cambiar('categoria', e.target.value)} {...aria('categoria')}>
            <option value="">Selecciona una categoría</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {error('categoria')}
        </label>
        <label htmlFor="modalidad">Modalidad
          <select id="modalidad" value={valores.modalidad} onChange={(e) => cambiar('modalidad', e.target.value)} {...aria('modalidad')}>
            <option value="">Selecciona modalidad</option>
            {MODALIDADES.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          {error('modalidad')}
        </label>
        <label htmlFor="ubicacion">Ubicación
          <input id="ubicacion" value={valores.ubicacion} onChange={(e) => cambiar('ubicacion', e.target.value)} placeholder="Ciudad, país o remoto" {...aria('ubicacion')} />
          {error('ubicacion')}
        </label>
        <div className="form-row-2">
          <label htmlFor="salario_min">Salario mín. (USD/mes)
            <input id="salario_min" inputMode="numeric" value={valores.salario_min} onChange={(e) => cambiar('salario_min', e.target.value)} {...aria('salario_min')} />
            {error('salario_min')}
          </label>
          <label htmlFor="salario_max">Salario máx. (USD/mes)
            <input id="salario_max" inputMode="numeric" value={valores.salario_max} onChange={(e) => cambiar('salario_max', e.target.value)} {...aria('salario_max')} />
            {error('salario_max')}
          </label>
        </div>
      </div>
      <div className="form-actions">
        <button className="button button--primary" disabled={guardando} type="submit">
          {guardando ? 'Guardando...' : empleo ? 'Guardar cambios' : 'Crear empleo'}
        </button>
        <button className="button button--outline" onClick={onCancel} type="button">Cancelar</button>
      </div>
    </form>
  )
}

export default EmpleoForm