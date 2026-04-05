function apiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!raw) {
    throw new Error(
      "NEXT_PUBLIC_API_URL não está definida. Crie .env.local a partir de .env.example.",
    );
  }
  return raw.replace(/\/+$/, "");
}

const API = apiBaseUrl();

export const REGIONS = [
  { slug: "africa", label: "África" },
  { slug: "americas", label: "Américas" },
  { slug: "asia", label: "Ásia" },
  { slug: "europe", label: "Europa" },
  { slug: "oceania", label: "Oceânia" },
] as const;

/** Nomes de região devolvidos pela API em inglês → português */
const REGION_API_PT: Record<string, string> = {
  Africa: "África",
  Americas: "Américas",
  Asia: "Ásia",
  Europe: "Europa",
  Oceania: "Oceânia",
  Antarctic: "Antártida",
};

/** Subregiões comuns da API → português */
const SUBREGION_API_PT: Record<string, string> = {
  "Western Africa": "África Ocidental",
  "Eastern Africa": "África Oriental",
  "Middle Africa": "África Central",
  "Northern Africa": "Norte de África",
  "Southern Africa": "África Austral",
  Caribbean: "Caraíbas",
  "Central America": "América Central",
  "North America": "América do Norte",
  "South America": "América do Sul",
  "Central Asia": "Ásia Central",
  "Eastern Asia": "Ásia Oriental",
  "South-Eastern Asia": "Sudeste Asiático",
  "Southern Asia": "Ásia Meridional",
  "Western Asia": "Ásia Ocidental",
  "Central Europe": "Europa Central",
  "Eastern Europe": "Europa Oriental",
  "Northern Europe": "Norte da Europa",
  "Southern Europe": "Sul da Europa",
  "Western Europe": "Europa Ocidental",
  "Australia and New Zealand": "Austrália e Nova Zelândia",
  Melanesia: "Melanésia",
  Micronesia: "Micronésia",
  Polynesia: "Polinésia",
  Antarctica: "Antártida",
};

export function regiaoEmPortugues(apiRegion: string): string {
  return REGION_API_PT[apiRegion] ?? apiRegion;
}

export function subregiaoEmPortugues(sub: string | undefined): string {
  if (!sub) return "";
  return SUBREGION_API_PT[sub] ?? sub;
}

export type RegionSlug = (typeof REGIONS)[number]["slug"];

export function isRegionSlug(s: string): s is RegionSlug {
  return REGIONS.some((r) => r.slug === s);
}

export type CountrySummary = {
  name: { common: string; official: string };
  cca3: string;
  capital?: string[];
  region: string;
  population: number;
  /** Emoji da bandeira (campo `flag` da API v3.1) */
  flag?: string;
  flags: { png: string; svg: string; alt?: string };
};

export type CountryDetail = CountrySummary & {
  subregion?: string;
  area: number;
  borders?: string[];
  tld?: string[];
  currencies?: Record<string, { name: string; symbol?: string }>;
  languages?: Record<string, string>;
  maps?: { googleMaps?: string; openStreetMaps?: string };
  /** Fusos no formato da API (ex.: UTC, UTC+01:00) */
  timezones?: string[];
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (res.status === 404) return [] as T;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export async function fetchCountriesByRegion(region: RegionSlug) {
  return fetchJson<CountrySummary[]>(`${API}/region/${region}`);
}

export async function fetchCountriesByName(query: string) {
  const q = encodeURIComponent(query.trim());
  if (!q) return [];
  return fetchJson<CountrySummary[]>(`${API}/name/${q}`);
}

export async function fetchCountryByCode(cca3: string) {
  const code = encodeURIComponent(cca3.toUpperCase());
  const list = await fetchJson<CountryDetail[]>(`${API}/alpha/${code}`);
  return list[0] ?? null;
}

/** País pelo nome comum (como na URL `/pais/[name]`). Usa correspondência exata quando possível. */
export async function fetchCountryByCommonName(
  nameFromPath: string,
): Promise<CountryDetail | null> {
  const decoded = nameFromPath.trim();
  if (!decoded) return null;
  const encoded = encodeURIComponent(decoded);

  let list = await fetchJson<CountryDetail[]>(
    `${API}/name/${encoded}?fullText=true`,
  );
  if (list.length === 1) return list[0];
  if (list.length > 1) {
    const exact = list.find((c) => c.name.common === decoded);
    return exact ?? list[0];
  }

  list = await fetchJson<CountryDetail[]>(`${API}/name/${encoded}`);
  if (!list.length) return null;
  const exact = list.find((c) => c.name.common === decoded);
  return exact ?? list[0];
}

export function sortByName(a: CountrySummary, b: CountrySummary) {
  return a.name.common.localeCompare(b.name.common, "pt");
}
