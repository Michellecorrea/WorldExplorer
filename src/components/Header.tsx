import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          WorldExplorer
        </Link>
        <nav className="flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="transition hover:text-teal-600 dark:hover:text-teal-400">
            Início
          </Link>
          <Link
            href="/sobre"
            className="transition hover:text-teal-600 dark:hover:text-teal-400"
          >
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  );
}
