import { useEffect, useState } from 'react'
import EmpleoForm from '../components/EmpleoForm'
import { actualizarEmpleo, crearEmpleo, eliminarEmpleo, getEmpleos } from '../services/empleosService'
import type { Empleo, EmpleoInput } from '../types/empleo'

type Mensaje = { tipo: 'ok' | 'error'; texto: string } | null

const AdminPage = () => {
  const [empleos, setEmpleos] = useState<Empleo[]>([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState<Mensaje>(null)
  const [formAbierto, setFormAbierto] = useState(false)
  const [editando, setEditando] = useState<Empleo | null>(null)

  const cargar = async () => {
    try {
      setEmpleos(await getEmpleos())
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudieron cargar los empleos.' })
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { cargar() }, [])

  const abrirNuevo = () => { setEditando(null); setFormAbierto(true) }
  const abrirEditar = (empleo: Empleo) => {
    setEditando(empleo)
    setFormAbierto(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const cerrarForm = () => { setFormAbierto(false); setEditando(null) }

  const guardar = async (data: EmpleoInput) => {
    try {
      if (editando) {
        await actualizarEmpleo(editando.id, data)
        setMensaje({ tipo: 'ok', texto: 'Empleo actualizado correctamente.' })
      } else {
        await crearEmpleo(data)
        setMensaje({ tipo: 'ok', texto: 'Empleo creado correctamente.' })
      }
      cerrarForm()
      await cargar()
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo guardar el empleo. Intenta de nuevo.' })
    }
  }

  const eliminar = async (empleo: Empleo) => {
    if (!window.confirm(`¿Eliminar "${empleo.titulo}"? Esta acción no se puede deshacer.`)) return
    try {
      await eliminarEmpleo(empleo.id)
      setMensaje({ tipo: 'ok', texto: 'Empleo eliminado correctamente.' })
      await cargar()
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el empleo.' })
    }
  }

  const remotos = empleos.filter((e) => e.modalidad === 'Remoto').length
  const categorias = new Set(empleos.map((e) => e.categoria)).size
  const empresas = new Set(empleos.map((e) => e.empresa)).size

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-kicker">CENTRO DE CONTROL</span>
          <h1>Gestión de empleos</h1>
          <p>Crea, edita y elimina las ofertas de la plataforma.</p>
        </div>
        {!formAbierto && (
          <button className="button button--primary" onClick={abrirNuevo} type="button">+ Nuevo empleo</button>
        )}
      </div>

      {mensaje && (
        <div className={`alert alert--${mensaje.tipo}`} role={mensaje.tipo === 'error' ? 'alert' : 'status'}>
          <span>{mensaje.texto}</span>
          <button aria-label="Cerrar mensaje" onClick={() => setMensaje(null)} type="button">✕</button>
        </div>
      )}

      {formAbierto && <EmpleoForm empleo={editando} onCancel={cerrarForm} onSubmit={guardar} />}

      <section className="stats-grid stats-grid--employer" aria-label="Indicadores" id="resumen">
        <article className="stat-card"><span className="stat-icon stat-icon--purple">◈</span><span className="stat-label">Empleos registrados</span><strong>{empleos.length}</strong></article>
        <article className="stat-card"><span className="stat-icon stat-icon--green">▧</span><span className="stat-label">Empresas</span><strong>{empresas}</strong><span className="stat-subtext">{categorias} categorías</span></article>
        <article className="stat-card"><span className="stat-icon stat-icon--orange">⌖</span><span className="stat-label">Empleos remotos</span><strong>{remotos}</strong></article>
      </section>

      <section className="dashboard-panel" id="actividad">
        <div className="dashboard-panel__heading">
          <div><h2>Listado de empleos</h2><p>{empleos.length} registros</p></div>
        </div>

        {cargando ? (
          <p>Cargando empleos...</p>
        ) : empleos.length === 0 ? (
          <p>Aún no hay empleos. Crea el primero con el botón “Nuevo empleo”.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Puesto</th>
                  <th scope="col">Empresa</th>
                  <th scope="col">Categoría</th>
                  <th scope="col">Modalidad</th>
                  <th scope="col">Salario (USD/mes)</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleos.map((e) => (
                  <tr key={e.id}>
                    <td><strong>{e.titulo}</strong><br /><small>{e.ubicacion}</small></td>
                    <td>{e.empresa}</td>
                    <td>{e.categoria}</td>
                    <td>{e.modalidad}</td>
                    <td>{e.salario_min} – {e.salario_max}</td>
                    <td>
                      <div className="table-actions">
                        <button className="button button--outline" onClick={() => abrirEditar(e)} type="button">Editar</button>
                        <button className="button button--danger" onClick={() => eliminar(e)} type="button">Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default AdminPage