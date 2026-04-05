import Link from "next/link";
import type { CountrySummary } from "@/lib/countries";
import { regiaoEmPortugues } from "@/lib/countries";

type Props = { country: CountrySummary };

export function CountrySearchResult({ country }: Props) {
  const capital = country.capital?.join(", ") ?? "—";
  const emoji = country.flag?.trim() || "🏳️";

  return (
    <article className="rounded-xl border border-zinc-200 bg-white/90 p-5 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60">
      <div className="mb-4 flex flex-wrap items-center gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
        <span
          className="text-5xl leading-none"
          title="Bandeira (emoji)"
          aria-hidden
        >
          {emoji}
        </span>
        <div className="flex min-h-[4rem] min-w-[6rem] items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={country.flags.svg || country.flags.png}
            alt={
              country.flags.alt ||
              `Bandeira em SVG — ${country.name.common}`
            }
            className="max-h-20 w-auto max-w-[8rem] object-contain object-left"
            loading="lazy"
          />
        </div>
      </div>
      <dl className="space-y-3 text-sm">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Nome oficial
          </dt>
          <dd className="mt-0.5 font-medium text-zinc-900 dark:text-zinc-100">
            {country.name.official}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Capital
          </dt>
          <dd className="mt-0.5 text-zinc-800 dark:text-zinc-200">
            {capital}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            População
          </dt>
          <dd className="mt-0.5 text-zinc-800 dark:text-zinc-200">
            {country.population.toLocaleString("pt-PT")}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Região
          </dt>
          <dd className="mt-0.5 text-zinc-800 dark:text-zinc-200">
            {regiaoEmPortugues(country.region)}
          </dd>
        </div>
      </dl>
      <div className="mt-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <Link
          href={`/pais/${encodeURIComponent(country.name.common)}`}
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Ver página completa do país →
        </Link>
      </div>
    </article>
  );
}
