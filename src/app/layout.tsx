import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "WorldExplorer",
    template: "%s | WorldExplorer",
  },
  description:
    "Portal de consulta de países com dados da API REST Countries: pesquisa por nome e navegação por região.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={inter.variable}>
      <body className="min-h-dvh bg-zinc-50 font-sans antialiased dark:bg-zinc-950">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
        <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
          Fonte de dados:{" "}
          <a
            href="https://restcountries.com"
            className="text-teal-600 underline-offset-2 hover:underline dark:text-teal-400"
            target="_blank"
            rel="noreferrer"
          >
            API REST Countries
          </a>
        </footer>
      </body>
    </html>
  );
}
