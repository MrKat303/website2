"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Compass, Grid2X2, Heart, Search, ShieldCheck } from "lucide-react";
import { ages, categories, regions, services } from "./catalogo";
import type { Service } from "./catalogo";
import { AppHeader, displayDate, OfficialLink, ServiceCard } from "./componentes";
import { guides } from "./guias";
import { filterServices, hasPrivacyRisk, searchDirectory, suggestServices } from "./orientacion";
import type { Filters } from "./orientacion";

const views = [
  { id: "directorio", label: "Directorio", icon: Grid2X2 },
  { id: "gratuitos", label: "Gratuitos", icon: Heart },
  { id: "chinchia", label: "Chinchia", icon: Compass },
  { id: "guias", label: "Derechos y trámites", icon: BookOpen },
] as const;

type View = typeof views[number]["id"];
const emptyFilters: Filters = { category: "", age: "", region: "" };

function FilterFields({ filters, update }: { filters: Filters; update: (filters: Filters) => void }) {
  return <div className="filter-fields">
    <label>
      Tipo de apoyo
      <select value={filters.category} onChange={(event) => update({ ...filters, category: event.target.value as Filters["category"] })}>
        <option value="">Todos los apoyos</option>
        {Object.entries(categories).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        <option value="orientacion">No sé qué apoyo necesito</option>
      </select>
    </label>
    <label>
      Rango de edad
      <select value={filters.age} onChange={(event) => update({ ...filters, age: event.target.value as Filters["age"] })}>
        <option value="">Todas las edades</option>
        {Object.entries(ages).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
      </select>
    </label>
    <label>
      Región
      <select value={filters.region} onChange={(event) => update({ ...filters, region: event.target.value as Filters["region"] })}>
        <option value="">Todas las regiones</option>
        {regions.map((region) => <option key={region}>{region}</option>)}
      </select>
    </label>
  </div>;
}

function Cards({ items, empty }: { items: Service[]; empty: string }) {
  return items.length ? (
    <div className="services-grid">{items.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
  ) : <p className="directory-empty">{empty}</p>;
}

function GuideList() {
  return <div className="guide-items">
    {guides.map((guide) => {
      const service = services.find(({ id }) => id === guide.service);
      if (!service) return null;
      return <details key={guide.id} className="guide-item">
        <summary><BookOpen size={19} aria-hidden="true" /> {guide.title}</summary>
        <div className="guide-content">
          <p><strong>Responsable</strong> {service.organization}</p>
          <p><strong>Plazo estimado</strong> {guide.time}</p>
          <ol>
            {guide.steps.map(({ title, detail }) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}
          </ol>
          <p><strong>Última revisión</strong> {displayDate(guide.updated)}</p>
          <p><strong>Cambios de esta revisión</strong> {guide.changes}</p>
          <OfficialLink href={service.official}>Ver instrucciones oficiales</OfficialLink>
        </div>
      </details>;
    })}
  </div>;
}

export function Explorer({ localModelEnabled }: { localModelEnabled: boolean }) {
  const [view, setView] = useState<View>("directorio");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [query, setQuery] = useState("");
  const [description, setDescription] = useState("");
  const [freeSuggestions, setFreeSuggestions] = useState(false);
  const [result, setResult] = useState<{ ids: string[]; mode: "ai" | "local" } | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);

  function clearOrientation() {
    request.current?.abort();
    request.current = null;
    setBusy(false);
    setResult(null);
    setNotice("");
  }

  function navigate(next: View) {
    if (next === view) return;
    clearOrientation();
    setDescription("");
    setView(next);
  }

  function setSearchFilters(next: Filters) {
    clearOrientation();
    setFilters(next);
  }

  async function orient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = description.trim();
    if (input.length < 8) {
      setNotice("Describe tu situación en al menos 8 caracteres.");
      return;
    }
    if (hasPrivacyRisk(input)) {
      setNotice("Quita números de contacto, correos o RUT antes de consultar.");
      return;
    }
    clearOrientation();
    setDescription("");
    const selected = { ...filters, free: freeSuggestions };
    const fallback = { ids: suggestServices(filterServices(selected), input), mode: "local" } as const;
    if (!localModelEnabled) {
      setResult(fallback);
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    try {
      const response = await fetch("/api/chinchia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filters, free: freeSuggestions, description: input }),
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Orientación no disponible");
      const answer = await response.json();
      if (request.current === controller) setResult(answer);
    } catch {
      if (request.current === controller) setResult(fallback);
    } finally {
      if (request.current === controller) {
        setBusy(false);
        request.current = null;
      }
    }
  }

  const isCatalog = view === "directorio" || view === "gratuitos";
  const items = searchDirectory({ ...filters, free: view === "gratuitos" }, query);
  const suggested = result?.ids.flatMap((id) => services.filter((service) => service.id === id)) ?? [];

  return (
    <div className="directory-app">
      <a className="skip" href="#contenido-directorio">Ir al contenido</a>
      <AppHeader />
      <main id="contenido-directorio">
        <section className="directory-hero">
          <div className="container">
            <p className="directory-kicker">Apoyos en Chile</p>
            <h1>Encuentra el siguiente paso</h1>
            <p>Busca servicios, beneficios y orientación para ti o para alguien a quien acompañas.</p>
          </div>
        </section>
        <div className="container directory-body">
          <nav className="directory-tabs" aria-label="Secciones de la aplicación">
            {views.map(({ id, label, icon: Icon }) =>
              <button type="button" key={id} aria-pressed={view === id} onClick={() => navigate(id)}>
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" /> {label}
              </button>)}
          </nav>

          {isCatalog && <section className="directory-section" aria-labelledby="catalog-title">
            <div className="directory-heading">
              <h2 id="catalog-title">{view === "gratuitos" ? "Recursos gratuitos" : "Directorio de servicios y beneficios"}</h2>
              <p>{view === "gratuitos" ? "Revisa los requisitos y las condiciones de los recursos con acceso o postulación sin costo." : "Cada ficha reúne los horarios, condiciones de acceso y canales oficiales."}</p>
            </div>
            <div className="filter-panel directory-form">
              <label className="directory-keywords">Buscar por nombre o palabra clave
                <span><Search size={18} aria-hidden="true" /><input type="search" placeholder="Por ejemplo, credencial o beca" value={query} onChange={(event) => setQuery(event.target.value)} /></span>
              </label>
              <FilterFields filters={filters} update={setSearchFilters} />
              <div className="filter-actions">
                <button type="button" onClick={() => { setSearchFilters(emptyFilters); setQuery(""); }}>Limpiar búsqueda</button>
                {(filters.category === "orientacion" || view === "gratuitos") && <button type="button" className="directory-action" onClick={() => { setFreeSuggestions(view === "gratuitos"); navigate("chinchia"); }}>Consultar a Chinchia <ArrowRight size={15} aria-hidden="true" /></button>}
              </div>
            </div>
            <p className="results-count" aria-live="polite">{items.length} {items.length === 1 ? "recurso" : "recursos"}</p>
            <Cards items={items} empty="No encontramos coincidencias. Prueba quitando un filtro o usando otra palabra." />
          </section>}

          {view === "chinchia" && <section className="directory-section" aria-labelledby="chinchia-app-title">
            <div className="directory-heading">
              <h2 id="chinchia-app-title">Chinchia</h2>
              <p>Cuéntame qué estás buscando y te mostraré recursos del directorio y a qué institución puedes acudir.</p>
            </div>
            <form className="directory-form chinchia-form" onSubmit={orient}>
              <FilterFields filters={filters} update={setSearchFilters} />
              <label htmlFor="situation">Describe lo que necesitas</label>
              <textarea id="situation" value={description} onChange={(event) => { setDescription(event.target.value); setNotice(""); }} rows={4} maxLength={600} aria-describedby="privacy-note" placeholder="Por ejemplo, busco apoyo para costear una silla de ruedas para una persona adulta." />
              <p id="privacy-note" className="privacy-note"><ShieldCheck size={17} aria-hidden="true" /> Evita escribir nombres, RUT, direcciones, teléfonos o diagnósticos identificables. La consulta se borra del formulario al buscar.</p>
              <label className="directory-checkbox"><input type="checkbox" checked={freeSuggestions} onChange={(event) => { clearOrientation(); setFreeSuggestions(event.target.checked); }} /> Solo recursos gratuitos</label>
              {notice && <p role="alert" className="directory-notice">{notice}</p>}
              <div className="filter-actions">
                <button type="submit" className="directory-action directory-primary" disabled={busy}>{busy ? "Buscando apoyos…" : "Orientarme"} <ArrowRight size={15} aria-hidden="true" /></button>
              </div>
            </form>
            <div aria-live="polite" className="orientation-status">
              {busy && <p>Chinchia está revisando los recursos disponibles.</p>}
              {result && <p>{result.mode === "ai" ? "Orientación con IA local." : "Orientación por coincidencias del catálogo."} {suggested.length ? "Confirma las condiciones directamente con la institución." : "Prueba una descripción más concreta o cambia los filtros."}</p>}
            </div>
            {result && <Cards items={suggested} empty="No hay coincidencias suficientes para orientar esta consulta." />}
          </section>}

          {view === "guias" && <section className="directory-section" aria-labelledby="guides-title">
            <div className="directory-heading">
              <h2 id="guides-title">Guía de derechos y trámites</h2>
              <p>Revisa los pasos, los documentos y la institución que puede ayudarte.</p>
            </div>
            <GuideList />
          </section>}

          <footer className="directory-footer">
            <details>
              <summary><ShieldCheck size={17} aria-hidden="true" /> Privacidad</summary>
              <p>Puedes buscar y consultar a Chinchia sin registrarte. La descripción se procesa para buscar coincidencias, se elimina del formulario al consultar y la aplicación no la guarda. Si el modelo opcional está activo, la consulta va al servidor de IA local. <a href="https://www.bcn.cl/leychile/navegar?idNorma=1209272">Marco legal de protección de datos</a>.</p>
            </details>
            <details>
              <summary><CheckCircle2 size={17} aria-hidden="true" /> Cómo se financia</summary>
              <p>El acceso a Encuentra Tu Apoyo es gratuito. El proyecto contempla publicidad, fondos concursables, convenios y donaciones voluntarias para sostener el alojamiento, mantenimiento y verificación de fichas. Cada institución establece las condiciones y costos de sus servicios.</p>
            </details>
            <span>Encuentra Tu Apoyo</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
