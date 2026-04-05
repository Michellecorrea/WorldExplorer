import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountryCard } from "@/components/CountryCard";
import {
  REGIONS,
  fetchCountriesByRegion,
  isRegionSlug,
  sortByName,
} from "@/lib/countries";

type Props = { params: { region: string } };

export async function generateStaticParams() {
  return REGIONS.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = params;
  if (!isRegionSlug(region)) return { title: "Região" };
  const label = REGIONS.find((r) => r.slug === region)!.label;
  return { title: label, description: `Países da região ${label}.` };
}

export default async function RegionPage({ params }: Props) {
  const { region } = params;
  if (!isRegionSlug(region)) notFound();

  const label = REGIONS.find((r) => r.slug === region)!.label;
  let countries;
  try {
    countries = await fetchCountriesByRegion(region);
  } catch {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
        <p className="font-medium">Não foi possível carregar os países.</p>
        <Link href="/" className="mt-2 inline-block text-sm underline">
          Voltar ao início
        </Link>
      </div>
    );
  }

  const sorted = [...countries].sort(sortByName);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/"
          className="text-sm text-teal-600 hover:underline dark:text-teal-400"
        >
          ← Início
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
          {label}
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          {sorted.length} {sorted.length === 1 ? "país" : "países"}
        </p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((c) => (
          <li key={c.cca3}>
            <CountryCard country={c} />
          </li>
        ))}
      </ul>
    </div>
  );
}
