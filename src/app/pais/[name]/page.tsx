import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  fetchCountryByCommonName,
  regiaoEmPortugues,
  subregiaoEmPortugues,
} from "@/lib/countries";

type Props = { params: { name: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = await fetchCountryByCommonName(params.name);
  if (!country) return { title: "País" };
  return {
    title: country.name.common,
    description: `Detalhes: ${country.name.official}`,
  };
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-zinc-100 py-3 last:border-0 dark:border-zinc-800">
      <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </dt>
      <dd className="mt-1 text-zinc-900 dark:text-zinc-100">{children}</dd>
    </div>
  );
}

export default async function PaginaPais({ params }: Props) {
  const country = await fetchCountryByCommonName(params.name);
  if (!country) notFound();

  const capital = country.capital?.join(", ") ?? "—";
  const emoji = country.flag?.trim() || "🏳️";
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "—";
  const currencies = country.currencies
    ? Object.entries(country.currencies)
        .map(
          ([codeCur, v]) =>
            `${v.name}${v.symbol ? ` (${v.symbol})` : ""} (${codeCur})`,
        )
        .join("; ")
    : "—";
  const tz =
    country.timezones?.length && country.timezones.length > 0
      ? country.timezones.join(", ")
      : "—";
  const sub =
    country.subregion != null && country.subregion !== ""
      ? subregiaoEmPortugues(country.subregion)
      : "—";

  return (
    <div className="space-y-8">
      <Link
        href="/"
        className="text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Início
      </Link>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-100 px-6 py-5 dark:border-zinc-800 sm:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-6xl leading-none" aria-hidden>
              {emoji}
            </span>
            <div className="flex min-h-[5rem] min-w-[8rem] items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={country.flags.svg || country.flags.png}
                alt={
                  country.flags.alt ||
                  `Bandeira em SVG — ${country.name.common}`
                }
                className="max-h-24 w-auto max-w-[10rem] object-contain object-left"
                loading="eager"
              />
            </div>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white">
            {country.name.common}
          </h1>
          <p className="mt-1 text-lg text-zinc-600 dark:text-zinc-400">
            {country.name.official}
          </p>
        </div>

        <div className="px-6 py-2 sm:px-8">
          <dl>
            <InfoRow label="Capital">{capital}</InfoRow>
            <InfoRow label="População">
              {country.population.toLocaleString("pt-PT")}
            </InfoRow>
            <InfoRow label="Região">{regiaoEmPortugues(country.region)}</InfoRow>
            <InfoRow label="Sub-região">{sub}</InfoRow>
            <InfoRow label="Idiomas falados">{languages}</InfoRow>
            <InfoRow label="Moedas utilizadas">{currencies}</InfoRow>
            <InfoRow label="Fusos horários">{tz}</InfoRow>
          </dl>
        </div>
      </div>
    </div>
  );
}
