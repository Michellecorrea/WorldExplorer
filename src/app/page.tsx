import Link from "next/link";
import { CountrySearchResult } from "@/components/CountrySearchResult";
import { SearchBar } from "@/components/SearchBar";
import {
  REGIONS,
  fetchCountriesByName,
  sortByName,
} from "@/lib/countries";

type Props = {
  searchParams: { q?: string };
};

export default async function HomePage({ searchParams }: Props) {
  const query = (searchParams.q ?? "").trim();

  let countries: Awaited<ReturnType<typeof fetchCountriesByName>> = [];
  let fetchError = false;

  if (query) {
    try {
      countries = await fetchCountriesByName(query);
    } catch {
      fetchError = true;
    }
  }

  const sorted = [...countries].sort(sortByName);

  return (
    <div className="home-3d-scene px-1 py-4 sm:px-3 sm:py-8">
      <div className="home-3d-card mx-auto max-w-5xl space-y-12 rounded-[1.75rem] border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-100/90 px-5 py-10 [backface-visibility:hidden] dark:border-zinc-800/90 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 sm:rounded-[2rem] sm:px-8 sm:py-12">
        <section className="space-y-6 text-center">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Explore o mundo
            </h1>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Pesquise países pelo nome ou escolha uma região para ver mais
              informações.
            </p>
          </div>
          <div className="flex justify-center">
            <SearchBar initialQuery={query} />
          </div>
        </section>

        {query && fetchError && (
          <section className="text-center" aria-live="polite">
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              Erro ao contactar a API. Tente novamente mais tarde.
            </p>
          </section>
        )}

        {query && !fetchError && sorted.length === 0 && (
          <section className="text-center text-zinc-600 dark:text-zinc-400">
            <p>
              Nenhum país encontrado para &quot;{query}&quot;. Tente outro
              termo.
            </p>
          </section>
        )}

        {sorted.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Resultados da pesquisa
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {sorted.map((c) => (
                <li key={c.cca3}>
                  <CountrySearchResult country={c} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Regiões
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/region/${r.slug}`}
                  aria-label={`Ver países de ${r.label}`}
                  className="flex h-full items-center justify-between rounded-xl border border-zinc-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-sm transition hover:border-blue-400 hover:bg-blue-50/60 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-blue-500 dark:hover:bg-blue-950/25"
                >
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {r.label}
                  </span>
                  <span
                    className="text-sm text-blue-600 dark:text-blue-400"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
