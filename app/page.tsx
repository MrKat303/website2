import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, BadgeDollarSign, BookOpen, Building2, CalendarDays,
  ClipboardList, FileText, HandHeart, HeartHandshake, MapPin, Search, ShieldCheck, Stethoscope,
} from "lucide-react";

const directoryFields = [
  { title: "Qué ofrece, a quién se dirige y cuánto cuesta", description: "Descripción del servicio, público, cobertura y condiciones de acceso, incluida la gratuidad, copago o arancel cuando corresponda.", icon: ClipboardList },
  { title: "Requisitos y documentación", description: "Qué documentos se solicitan, dónde obtenerlos y ante qué institución presentarlos.", icon: FileText },
  { title: "Días y horarios de atención", description: "Cuándo atiende la institución, en qué modalidad y si se requiere agendar.", icon: CalendarDays },
  { title: "Institución y contacto oficial", description: "Nombre y logo de la entidad responsable, teléfono, correo, dirección, enlace oficial y fecha de última actualización.", icon: Building2 },
];

const supportTypes = [
  "Beneficios económicos", "Educación", "Trabajo", "Salud y rehabilitación",
  "Derechos y trámites", "Organizaciones", "No sé qué apoyo necesito",
];

const ageGroups = [
  "Primera infancia", "Niños y niñas", "Adolescentes", "Jóvenes", "Adultos", "Adultos mayores",
];

const freeResources = [
  "Programas estatales", "Fundaciones y organizaciones", "Orientación gratuita",
  "Apoyos educativos", "Rehabilitación gratuita, cuando corresponda",
];

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Encuentra Tu Apoyo, inicio">
      <span className="brand-icon"><HeartHandshake size={22} strokeWidth={1.65} aria-hidden="true" /></span>
      <span>Encuentra Tu <strong>Apoyo</strong></span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Ir al contenido</a>
      <header id="inicio" className="site-header">
        <div className="topline">
          <MapPin size={12} aria-hidden="true" /> Directorio de apoyos en Chile
        </div>
        <nav className="container header-inner" aria-label="Navegación principal">
          <div className="nav-group nav-left">
            <a href="#nosotros">Quiénes somos</a>
            <a href="#como-funciona">Cómo funciona</a>
          </div>
          <Brand />
          <div className="nav-group nav-right">
            <Link className="button" href="/directorio">Ingresar a la app <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Encuentra el apoyo<br /> que necesitas</h1>
              <p className="hero-description">Para personas neurodivergentes, personas con discapacidad, sus familias y quienes las cuidan.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/directorio">Ingresar a la app <ArrowRight size={14} aria-hidden="true" /></Link>
                <a className="button" href="#como-funciona">Cómo funciona <ArrowDown size={14} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-visual">
              <Image src="/encuentra-apoyo.webp" alt="Tres personas conversan en un parque. Una de ellas usa silla de ruedas." fill sizes="(max-width: 700px) 94vw, (max-width: 1200px) 48vw, 560px" preload />
            </div>
          </div>
        </section>

        <nav className="support-strip" aria-label="Secciones del directorio">
          <div className="container strip-inner">
            <a href="#apoyos"><Stethoscope size={17} aria-hidden="true" /> Directorio de apoyos</a>
            <a href="#recursos-gratuitos"><BadgeDollarSign size={17} aria-hidden="true" /> Recursos gratuitos</a>
            <a href="#chinchia"><Search size={17} aria-hidden="true" /> Buscador y Chinchia</a>
            <a href="#derechos"><BookOpen size={17} aria-hidden="true" /> Derechos y trámites</a>
          </div>
        </nav>

        <section className="section container" id="nosotros" aria-labelledby="nosotros-title">
          <div className="about-grid">
            <div className="section-heading">
              <h2 id="nosotros-title">Quiénes somos</h2>
              <p>Somos una iniciativa chilena que busca facilitar el acceso a apoyos para personas neurodivergentes, personas con discapacidad, sus familias y personas cuidadoras.</p>
            </div>
            <div className="about-work">
              <h3>Qué hacemos</h3>
              <p>Reunimos en un solo lugar información sobre servicios, beneficios, subsidios e instituciones. Explicamos qué ofrece cada recurso, quién puede acceder y dónde consultar, para que sea más fácil dar el siguiente paso.</p>
            </div>
          </div>
        </section>

        <section className="section how-section" id="como-funciona" aria-labelledby="como-funciona-title">
          <div className="container">
            <div className="section-heading centered">
              <h2 id="como-funciona-title">Cómo funciona la app</h2>
              <p>Busca un apoyo, revisa sus requisitos y encuentra el canal oficial para solicitarlo.</p>
            </div>

            <article className="feature-grid" id="apoyos" aria-labelledby="apoyos-title">
              <div className="feature-copy">
                <Stethoscope className="feature-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                <h3 id="apoyos-title">Directorio de servicios y beneficios</h3>
                <p>El catálogo se organizará por tipo de apoyo. Cada servicio tendrá una sola ficha, con palabras clave que permitirán encontrarla desde distintas búsquedas sin repetir resultados.</p>
              </div>
              <dl className="checklist feature-panel" id="informacion">
                {directoryFields.map(({ title, description, icon: Icon }) => (
                  <div key={title}>
                    <dt><Icon size={18} aria-hidden="true" /> {title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="feature-grid" id="recursos-gratuitos" aria-labelledby="gratuitos-title">
              <div className="feature-copy">
                <BadgeDollarSign className="feature-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                <h3 id="gratuitos-title">Recursos de acceso gratuito</h3>
                <p>Un apartado para los servicios, beneficios y programas sin costo del directorio general. Chinchia podrá ayudarte a identificar la institución responsable y abrir su enlace oficial.</p>
              </div>
              <div className="feature-panel free-panel">
                <ul className="tags" aria-label="Recursos que podrá incluir">
                  {freeResources.map((resource) => <li key={resource}>{resource}</li>)}
                </ul>
                <p>Cada ficha indicará los requisitos para acceder sin costo, la cobertura, los posibles cupos limitados y los días y horarios de atención, incluidos los de la mesa de ayuda cuando corresponda.</p>
              </div>
            </article>

            <article className="feature-grid" id="chinchia" aria-labelledby="chinchia-title">
              <div className="feature-copy">
                <Search className="feature-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                <h3 id="chinchia-title">Buscador y asistente Chinchia</h3>
                <p>Podrás elegir filtros o describir tu situación con tus propias palabras. Chinchia relacionará tu consulta con los recursos del directorio. La orientación puede usar un modelo de IA local cuando esté configurado.</p>
                <p>Los resultados mostrarán los días y horarios de atención, los requisitos y el enlace oficial. Podrás ajustar tu búsqueda o editar tu descripción para encontrar otros apoyos.</p>
                <details className="feature-details">
                  <summary>Reportes y sugerencias</summary>
                  <p>La app contempla reportar enlaces rotos o datos desactualizados, evaluar si la orientación fue útil y dejar comentarios o sugerencias anónimas.</p>
                </details>
              </div>
              <div className="feature-panel filter-panel">
                <h4>Filtros de búsqueda rápida</h4>
                <dl className="filter-list">
                  <div>
                    <dt>Tipo de apoyo</dt>
                    <dd><ul className="tags">{supportTypes.map((type) => <li key={type}>{type}</li>)}</ul></dd>
                  </div>
                  <div>
                    <dt id="etapas">Rango de edad</dt>
                    <dd><ul className="tags">{ageGroups.map((age) => <li key={age}>{age}</li>)}</ul></dd>
                  </div>
                  <div>
                    <dt>Región</dt>
                    <dd>Todas las regiones de Chile.</dd>
                  </div>
                </dl>
              </div>
            </article>

            <article className="feature-grid" id="derechos" aria-labelledby="derechos-title">
              <div className="feature-copy">
                <BookOpen className="feature-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                <h3 id="derechos-title">Guía de derechos y trámites</h3>
                <p>Explicará en lenguaje simple cómo realizar un trámite y te dirigirá al organismo que corresponda.</p>
              </div>
              <ul className="feature-panel guide-list">
                <li>Pasos del trámite y plazos aproximados.</li>
                <li>Documentos necesarios, dónde obtenerlos y dónde presentarlos.</li>
                <li>Institución responsable, enlace oficial, fecha de revisión y cambios recientes.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section container" id="cuidadores" aria-labelledby="cuidadores-title">
          <div className="caregiver">
            <span className="caregiver-icon"><HandHeart size={25} strokeWidth={1.6} aria-hidden="true" /></span>
            <div>
              <h2 id="cuidadores-title">Apoyo para quienes cuidan</h2>
              <p>Las familias y personas cuidadoras también podrán encontrar beneficios, capacitación, acompañamiento y redes de cuidado con sus requisitos, horarios y condiciones de acceso.</p>
            </div>
          </div>
        </section>

        <section className="privacy-section" id="privacidad" aria-labelledby="privacidad-title">
          <div className="container privacy-inner">
            <ShieldCheck className="feature-icon" size={27} strokeWidth={1.65} aria-hidden="true" />
            <div>
              <h2 id="privacidad-title">Privacidad de las consultas</h2>
              <p>El buscador y Chinchia están diseñados para funcionar sin registro ni entrega de datos personales. La descripción se usa para orientar la búsqueda y la aplicación no la guarda.</p>
              <p>El proyecto contempla la Ley N.º 19.628 y su modificación mediante la Ley N.º 21.719, cuya entrada en vigor está prevista para el 15 de octubre de 2027. <a className="inline-link" href="https://www.bcn.cl/leychile/navegar?idNorma=1209272">Consultar la Ley N.º 21.719</a>.</p>
            </div>
          </div>
        </section>

        <section className="section container app-section" id="ingresar" aria-labelledby="ingresar-title">
          <div className="section-heading centered">
            <h2 id="ingresar-title">Acceso a la app</h2>
            <Link className="button button-primary" href="/directorio">Ingresar a la app <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand />
          <a className="text-link" href="#privacidad">Privacidad</a>
          <a className="text-link" href="#inicio">Volver al inicio</a>
        </div>
      </footer>
    </>
  );
}
