
import './App.css'

const WHATSAPP = '51961425170'

function App() {
  const reservar = (servicio = 'una sesión de coaching') => {
    const mensaje = `Hola Coach Max, deseo información sobre ${servicio}.`
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`,
      '_blank'
    )
  }

  return (
    <>
      <header className="header">
        <a href="#inicio" className="logo">
          <span className="logo-icon">C</span>
          COACH <strong>MAX</strong>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#personal">Coaching personal</a>
          <a href="#pareja">Coaching de pareja</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <button className="header-button" onClick={() => reservar()}>
          Reservar cita
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">TU BIENESTAR IMPORTA</span>

            <h1>
              COACHING <span>PERSONAL</span> Y PAREJA
            </h1>

            <p>
              Descubre tu potencial, fortalece tus relaciones
              y comienza a construir la vida que deseas.
            </p>

            <div className="hero-buttons">
              <button onClick={() => reservar()}>
                RESERVAR MI CITA
              </button>

              <a href="#servicios" className="secondary-button">
                CONOCER SERVICIOS
              </a>
            </div>

            <div className="hero-note">
              Desarrollo personal · Relaciones · Bienestar
            </div>
          </div>
        </section>

        <section className="intro" id="servicios">
          <span className="eyebrow">UN CAMBIO COMIENZA CONTIGO</span>
          <h2>Invierte en tu <span>bienestar</span></h2>
          <p>
            Cada persona y cada relación tiene la oportunidad de crecer.
            Encuentra orientación para avanzar hacia una vida más plena.
          </p>
        </section>

        <section className="services">
          <article className="service-card" id="personal">
            <div className="service-number">01</div>
            <span className="service-tag">CRECIMIENTO INDIVIDUAL</span>
            <h2>Coaching personal</h2>
            <p>
              Trabaja en tu desarrollo personal y descubre herramientas
              para alcanzar tus objetivos.
            </p>

            <ul>
              <li>Descubrimiento de identidad y propósito.</li>
              <li>Desarrollo de autoestima y confianza.</li>
              <li>Inteligencia emocional.</li>
              <li>Habilidades sociales y liderazgo.</li>
              <li>Desarrollo de tu máximo potencial.</li>
            </ul>

            <button onClick={() => reservar('coaching personal')}>
              QUIERO CRECER →
            </button>
          </article>

          <article className="service-card couple" id="pareja">
            <div className="service-number">02</div>
            <span className="service-tag">CONEXIÓN Y COMUNICACIÓN</span>
            <h2>Coaching de pareja</h2>
            <p>
              Fortalece tu relación construyendo una comunicación
              más sana y una conexión emocional.
            </p>

            <ul>
              <li>Técnicas para mejorar la comunicación.</li>
              <li>Estrategias para resolver conflictos.</li>
              <li>Fortalecimiento de la intimidad.</li>
              <li>Conexión emocional.</li>
              <li>Construcción de una relación más fuerte.</li>
            </ul>

            <button onClick={() => reservar('coaching de pareja')}>
              FORTALECER MI RELACIÓN →
            </button>
          </article>
        </section>

        <section className="quote-section">
          <span className="eyebrow">TU HISTORIA PUEDE CAMBIAR</span>
          <h2>
            El primer paso hacia una mejor versión de ti comienza hoy.
          </h2>
          <button onClick={() => reservar()}>
            COMENZAR AHORA
          </button>
        </section>

        <section className="contact" id="contacto">
          <span className="eyebrow">ESTAMOS PARA ORIENTARTE</span>
          <h2>¿Listo para dar el siguiente paso?</h2>
          <p>
            Comunícate con Coach Max y solicita información sobre tus sesiones.
          </p>

          <div className="contact-number">+51 961 425 170</div>

          <button onClick={() => reservar()}>
            CONTACTAR POR WHATSAPP
          </button>
        </section>
      </main>

      <footer>
        <a href="#inicio" className="logo">
          <span className="logo-icon">C</span>
          COACH <strong>MAX</strong>
        </a>
        <p>Tu bienestar importa.</p>
        <small>
          © {new Date().getFullYear()} Coach Max. Todos los derechos reservados.
        </small>
      </footer>

      <button
        className="whatsapp-float"
        onClick={() => reservar()}
        aria-label="Contactar por WhatsApp"
      >
        ✆
      </button>
    </>
  )
}

export default App
