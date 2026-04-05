import { redirect } from "next/navigation";

type Props = { searchParams: { q?: string } };

/** Mantém URLs antigas /search?q=… a funcionar: os resultados ficam na página inicial. */
export default function SearchPage({ searchParams }: Props) {
  const raw = searchParams.q?.trim();
  if (raw) {
    redirect(`/?q=${encodeURIComponent(raw)}`);
  }
  redirect("/");
}
