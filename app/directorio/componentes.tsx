import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Clock3, HeartHandshake, MapPin } from "lucide-react";
import { categories } from "./catalogo";
import type { Service } from "./catalogo";

export function AppHeader({ detail = false }: { detail?: boolean }) {
  return (
    <header className="directory-header">
      <div className="container directory-header-inner">
        <Link href="/" className="directory-brand">
          <HeartHandshake size={23} strokeWidth={1.75} aria-hidden="true" />
          <span>Encuentra Tu <strong>Apoyo</strong></span>
        </Link>
        <Link href={detail ? "/directorio" : "/"} className="directory-back">
          <ArrowLeft size={15} aria-hidden="true" /> {detail ? "Volver al directorio" : "Volver a la portada"}
        </Link>
      </div>
    </header>
  );
}

export function Institution({ service }: { service: Service }) {
  return <span className="institution">
    {service.logo
      // eslint-disable-next-line @next/next/no-img-element
      ? <img src={service.logo} alt="" width="42" height="32" />
      : <span className="institution-initials" aria-hidden="true">{service.initials}</span>}
    <span>{service.organization}</span>
  </span>;
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <Institution service={service} />
      <h3><Link href={"/directorio/" + service.id}>{service.name}</Link></h3>
      <p>{service.summary}</p>
      <div className="service-meta">
        <span className={service.cost === "Gratis" ? "cost-free" : "cost-conditional"}>{service.cost}</span>
        <span>{categories[service.categories[0]]}</span>
      </div>
      <p className="service-hours"><Clock3 size={16} aria-hidden="true" /><span><strong>{service.contact.channel}</strong><br />{service.contact.hours}</span></p>
      <p className="service-coverage"><MapPin size={15} aria-hidden="true" />{service.regions === "Nacional" ? "Cobertura nacional" : service.regions.join(", ")}</p>
      <Link href={"/directorio/" + service.id} className="directory-action">Ver ficha <span className="sr-only">de {service.name}</span><ArrowDownRight size={16} aria-hidden="true" /></Link>
    </article>
  );
}

export function OfficialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="directory-action">{children} <ArrowUpRight size={16} aria-hidden="true" /></a>;
}

export function displayDate(value: string) {
  return new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(value + "T00:00:00Z"));
}
