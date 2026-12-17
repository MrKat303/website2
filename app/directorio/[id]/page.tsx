import Link from "next/link";
import { CalendarDays, FileText, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppHeader, displayDate, Institution, OfficialLink } from "../componentes";
import { ages, categories, services } from "../catalogo";
import "../directorio.css";

type RouteProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return services.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { id } = await params;
  const service = services.find((item) => item.id === id);
  return { title: service ? service.name + " | Encuentra Tu Apoyo" : "Ficha del directorio", description: service?.summary };
}

export default async function ServicePage({ params }: RouteProps) {
  const { id } = await params;
  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const { contact } = service;

  return (
    <div className="directory-app">
      <a className="skip" href="#detalle">Ir al contenido</a>
      <AppHeader detail />
      <main id="detalle">
        <section className="directory-hero detail-hero">
          <div className="container">
            <Institution service={service} />
            <h1>{service.name}</h1>
            <p>{service.summary}</p>
            <OfficialLink href={service.official}>Abrir ficha oficial</OfficialLink>
          </div>
        </section>
        <div className="container detail-grid">
          <div className="detail-copy">
            <section aria-labelledby="audiencia">
              <h2 id="audiencia">A quién está dirigido</h2>
              <p>{service.audience}</p>
              <p><strong>Aplicación por edad</strong> {service.ages === "Todas" ? "Todas las edades, según requisitos." : service.ages.map((age) => ages[age]).join(", ")}</p>
              <p><strong>Categorías</strong> {service.categories.map((category) => categories[category]).join(", ")}</p>
            </section>
            <section aria-labelledby="requisitos">
              <h2 id="requisitos">Requisitos de acceso</h2>
              <ul>{service.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
            </section>
            <section aria-labelledby="documentos">
              <h2 id="documentos">Documentos y dónde obtenerlos</h2>
              <dl>
                {service.documents.map(({ name, where }) => <div key={name}><dt><FileText size={17} aria-hidden="true" /> {name}</dt><dd>{where}</dd></div>)}
              </dl>
            </section>
            <section aria-labelledby="costos">
              <h2 id="costos">Costo y condiciones</h2>
              <p>{service.conditions}</p>
            </section>
          </div>
          <aside className="contact-card" aria-labelledby="contacto">
            <h2 id="contacto">Horarios y contacto</h2>
            <p><strong>{contact.channel}</strong></p>
            <p className="contact-line"><CalendarDays size={17} aria-hidden="true" /> {contact.hours}</p>
            <p className="contact-line"><MapPin size={17} aria-hidden="true" /> {service.regions === "Nacional" ? "Cobertura nacional. Confirma disponibilidad local cuando corresponda." : service.regions.join(", ")}</p>
            {contact.address && <p>{contact.address}</p>}
            {contact.telephone && <p className="contact-line"><Phone size={17} aria-hidden="true" /> <a href={"tel:" + contact.telephone.replace(/[^+\d]/g, "")}>{contact.telephone}</a></p>}
            {contact.email && <p><a href={"mailto:" + contact.email}>{contact.email}</a></p>}
            <OfficialLink href={contact.url}>Consultar canal de atención</OfficialLink>
            <p className="contact-reviewed">Última revisión de la ficha <time dateTime={service.reviewed}>{displayDate(service.reviewed)}</time></p>
          </aside>
        </div>
        <div className="container detail-footer"><Link href="/directorio" className="directory-action">Ver todos los servicios</Link></div>
      </main>
    </div>
  );
}
