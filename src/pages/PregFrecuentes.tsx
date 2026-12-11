import { Link } from 'react-router-dom'

const preguntas = [
  {
    pregunta: '¿Qué es este sistema y para qué sirve?',
    respuesta: 'Explora y encontrar el empleo que mejor se adapte a tus necesidades. La plataforma ofrece una variedad de oportunidades laborales y herramientas para facilitar tu búsqueda.',
  },
  {
    pregunta: '¿Necesito registrarme para utilizar el sistema?',
    respuesta: 'Sí. Inicia sesión o crea una cuenta para acceder a las ofertas y utilizar las funciones disponibles para tu perfil.',
  },
  {
    pregunta: '¿Cómo puedo acceder a las funcionalidades exclusivas?',
    respuesta: 'Las funcionalidades exclusivas están disponibles para usuarios registrados. Inicia sesión o crea una cuenta para acceder a ellas.',
  },
  {
    pregunta: '¿Puedo utilizar el sistema desde mi celular?',
    respuesta: 'Sí. La plataforma cuenta con un diseño responsivo que permite visualizar y utilizar sus funcionalidades desde computadoras, tablets y teléfonos móviles.contrar oportunidades que se ajusten a lo que buscas.',
  },
  {
    pregunta: '¿Qué hago si tengo problemas para utilizar el sistema?',
    respuesta: 'Si tienes dificultades para iniciar sesión o utilizar la plataforma, comunícate con el equipo de soporte de Talento para que pueda ayudarte.',
  },
  
  {
    pregunta: '¿Cómo puedo encontrar ofertas de empleo?',
    respuesta: 'Explora las vacantes disponibles en la sección de empleos. Puedes buscar por puesto, empresa, categoría, ubicación o modalidad para encontrar oportunidades que se ajusten a lo que buscas.',
  },
  {
    pregunta: '¿Necesito crear una cuenta para consultar las ofertas?',
    respuesta: 'Sí. Inicia sesión o crea una cuenta para acceder a las ofertas y utilizar las funciones disponibles para tu perfil.',
  },
  {
    pregunta: '¿Cómo puedo publicar una oferta de empleo?',
    respuesta: 'Las empresas pueden ingresar con una cuenta de colaborador y utilizar su panel para preparar y gestionar nuevas oportunidades laborales.',
  },
  {
    pregunta: '¿Qué modalidades de trabajo puedo encontrar?',
    respuesta: 'La plataforma reúne ofertas presenciales, híbridas y remotas. Puedes usar el filtro de búsqueda para mostrar las modalidades que te interesan.',
  },
  {
    pregunta: '¿A quién contacto si tengo un problema con mi cuenta?',
    respuesta: 'Si tienes dificultades para iniciar sesión o utilizar la plataforma, comunícate con el equipo de soporte de Talento para que pueda ayudarte.',
  },
]

const PregFrecuentes = () => (
  <main className="faq-page">
    <header className="faq-heading">
      <span className="section-kicker">ESTAMOS AQUÍ PARA AYUDARTE</span>
      <h1>Preguntas frecuentes</h1>
      <p>Encuentra respuestas sobre cómo buscar empleo y aprovechar Talento.</p>
    </header>

    <section aria-label="Preguntas y respuestas" className="faq-list">
      {preguntas.map(({ pregunta, respuesta }, index) => (
        <details className="faq-item" key={pregunta}>
          <summary>
            <span className="faq-item__number">{String(index + 1).padStart(2, '0')}</span>
            <span>{pregunta}</span>
            <span aria-hidden="true" className="faq-item__icon" />
          </summary>
          <p>{respuesta}</p>
        </details>
      ))}
    </section>

    <aside className="faq-contact">
      <div>
        <h2>¿Aún tienes dudas?</h2>
        <p>Inicia sesión para continuar explorando oportunidades en Talento.</p>
      </div>
      <Link className="button button--primary" to="/login">Iniciar sesión <span>→</span></Link>
    </aside>
  </main>
)

export default PregFrecuentes