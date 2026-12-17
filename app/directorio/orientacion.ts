import { ages, categories, regions, services } from "./catalogo";
import type { Age, Category, Region, Service } from "./catalogo";

export type Filters = {
  category: Category | "" | "orientacion";
  age: Age | "";
  region: Region | "";
};

type SearchFilters = Filters & { free?: boolean };
const ignored = new Set(["para", "estoy", "esta", "esto", "sobre", "tengo", "tiene", "como", "puedo", "hacer", "quiero", "necesito", "ayuda", "persona", "buscar", "apoyo", "donde", "unos", "unas", "cual", "cuales", "traves"]);

export function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function words(value: string) {
  return [...new Set(normalize(value).split(" ").filter((word) => word.length >= 3))];
}

export function hasPrivacyRisk(value: string) {
  return /[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b(?:\d{1,2}\.\d{3}\.\d{3}|\d{7,8})\s*-\s*[\dkK]\b|(?:\d[\s().-]*){8,}/i.test(value);
}

export function filterServices(filters: SearchFilters) {
  return services.filter((service) =>
    (!filters.free || service.cost === "Gratis") &&
    (!filters.category || filters.category === "orientacion" || service.categories.includes(filters.category)) &&
    (!filters.age || service.ages === "Todas" || service.ages.includes(filters.age)) &&
    (!filters.region || service.regions === "Nacional" || service.regions.includes(filters.region)));
}

export function searchDirectory(filters: SearchFilters, query: string) {
  const terms = words(query);
  const matching = filterServices(filters);
  if (!terms.length) return matching;
  return matching.filter((service) => {
    const vocabulary = searchableWords(service);
    return terms.every((term) => vocabulary.some((word) => word.startsWith(term)));
  });
}

function searchableWords(service: Service) {
  return words([service.name, service.organization, service.summary, service.audience,
    ...service.categories.map((category) => categories[category]), ...service.keywords].join(" "));
}

export function suggestServices(candidates: Service[], description: string) {
  const normalized = " " + normalize(description) + " ";
  const terms = words(description).filter((word) => !ignored.has(word));
  const ranked = candidates
    .map((service) => {
      const vocabulary = searchableWords(service);
      const wordMatches = terms.filter((term) => vocabulary.some((word) => word === term ||
        (term.length >= 5 && (word.startsWith(term) || term.startsWith(word) && word.length >= 5))));
      const phrases = service.keywords.filter((keyword) => normalized.includes(" " + normalize(keyword) + " "));
      return { service, score: wordMatches.length + phrases.length * 3 };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
  const minimumScore = Math.max(1, Math.ceil((ranked[0]?.score ?? 0) * 0.45));
  return ranked
    .filter(({ score }) => score >= minimumScore)
    .slice(0, 4)
    .map(({ service }) => service.id);
}

export function parseFilters(value: unknown): Filters | undefined {
  if (!value || typeof value !== "object") return undefined;
  const data = value as Record<string, unknown>;
  const { category, age, region } = data;
  if (typeof category !== "string" || typeof age !== "string" || typeof region !== "string") return undefined;
  if (category && category !== "orientacion" && !Object.hasOwn(categories, category)) return undefined;
  if (age && !Object.hasOwn(ages, age)) return undefined;
  if (region && !regions.includes(region as Region)) return undefined;
  return { category: category as Filters["category"], age: age as Filters["age"], region: region as Filters["region"] };
}
