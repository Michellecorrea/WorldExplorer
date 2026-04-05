import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Informações acadêmicas e sobre o projeto WorldExplorer.",
};

const ALUNO = {
  nome: "Michelle de Souza Corrêa Rodrigues",
  matricula: "2411560991004",
  curso: "Sistemas para internet",
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <Link
        href="/"
        className="inline-flex text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Voltar à página principal
      </Link>

      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Sobre o projeto
        </h1>

        <section className="mt-8 space-y-4 text-zinc-800 dark:text-zinc-200">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Nome do aluno
            </h2>
            <p className="mt-1 text-lg">{ALUNO.nome}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Matrícula
            </h2>
            <p className="mt-1 text-lg">{ALUNO.matricula}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Curso
            </h2>
            <p className="mt-1 text-lg">{ALUNO.curso}</p>
          </div>
        </section>

        <section className="mt-10 border-t border-zinc-100 pt-8 dark:border-zinc-800">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Descrição do projeto
          </h2>
          <p className="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">
            O <strong>WorldExplorer</strong> é um portal desenvolvido com Next.js
            14 (App Router) que utiliza a API pública REST Countries para
            pesquisar países pelo nome, listar nações por região e apresentar
            fichas com área, população, capitais, idiomas, moedas e fusos
            horários, com interface em português.
          </p>
        </section>
      </div>
    </div>
  );
}
