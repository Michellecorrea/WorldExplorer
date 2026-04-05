import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function PaginaNaoEncontrada() {
  return (
    <div className="mx-auto max-w-lg space-y-6 py-16 text-center">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
        Página não encontrada
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        O endereço que procura não existe ou foi movido. Verifique o URL ou
        regresse à página inicial.
      </p>
      <Link
        href="/"
        className="inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
      >
        Ir para o início
      </Link>
    </div>
  );
}
