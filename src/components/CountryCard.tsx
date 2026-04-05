import Link from "next/link";
import type { CountrySummary } from "@/lib/countries";

type Props = { country: CountrySummary };

export function CountryCard({ country }: Props) {
  const capital = country.capital?.[0] ?? "—";
  const src = country.flags.png || country.flags.svg;
  return (
    <Link
      href={`/country/${country.cca3}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:border-teal-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-700"
    >
      <div className="relative aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-800">
        {/* img nativo: URLs do Wikimedia (ex.: Afeganistão) falham com next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={country.flags.alt || `Bandeira de ${country.name.common}`}
          className="absolute inset-0 h-full w-full object-cover transition group-hover:opacity-95"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
          {country.name.common}
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          <span className="text-zinc-400 dark:text-zinc-500">Capital: </span>
          {capital}
        </p>
        <p className="mt-auto pt-3 text-xs text-zinc-400 dark:text-zinc-500">
          População: {country.population.toLocaleString("pt-PT")}
        </p>
      </div>
    </Link>
  );
}
