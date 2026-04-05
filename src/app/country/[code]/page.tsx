import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  fetchCountryByCode,
  regiaoEmPortugues,
  subregiaoEmPortugues,
} from "@/lib/countries";

type Props = { params: { code: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = params;
  const country = await fetchCountryByCode(code);
  if (!country) return { title: "País" };
  return {
    title: country.name.common,
    description: `Informações sobre ${country.name.official}.`,
  };
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-zinc-100 py-3 last:border-0 dark:border-zinc-800">
      <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </dt>
      <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{children}</dd>
    </div>
  );
}

export default async function CountryPage({ params }: Props) {
  const { code } = params;
  const country = await fetchCountryByCode(code);
  if (!country) notFound();

  const capital = country.capital?.join(", ") ?? "—";
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "—";
  const currencies = country.currencies
    ? Object.entries(country.currencies)
        .map(([codeCur, v]) => `${v.name}${v.symbol ? ` (${v.symbol})` : ""} — ${codeCur}`)
        .join("; ")
    : "—";
  const borders =
    country.borders && country.borders.length > 0
      ? country.borders.join(", ")
      : "Nenhuma fronteira terrestre listada";

  const flagSrc = country.flags.png || country.flags.svg;

  return (
    <div className="space-y-8">
      <Link
        href="/"
        className="text-sm text-teal-600 hover:underline dark:text-teal-400"
      >
        ← Início
      </Link>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/3] min-h-[200px] bg-zinc-100 dark:bg-zinc-800 lg:aspect-auto lg:min-h-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={flagSrc}
              alt={country.flags.alt || `Bandeira de ${country.name.common}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              {country.name.common}
            </h1>
            <p className="mt-1 text-lg text-zinc-600 dark:text-zinc-400">
              {country.name.official}
            </p>
            <dl className="mt-6">
              <InfoRow label="Capital">{capital}</InfoRow>
              <InfoRow label="Região / subregião">
                {regiaoEmPortugues(country.region)}
                {country.subregion
                  ? ` · ${subregiaoEmPortugues(country.subregion)}`
                  : ""}
              </InfoRow>
              <InfoRow label="População">
                {country.population.toLocaleString("pt-PT")}
              </InfoRow>
              <InfoRow label="Área (km²)">
                {country.area.toLocaleString("pt-PT")}
              </InfoRow>
              <InfoRow label="Idiomas">{languages}</InfoRow>
              <InfoRow label="Moedas">{currencies}</InfoRow>
              <InfoRow label="Fronteiras (códigos)">{borders}</InfoRow>
            </dl>
            {country.maps?.googleMaps && (
              <a
                href={country.maps.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit items-center rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
              >
                Ver no Google Maps
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
