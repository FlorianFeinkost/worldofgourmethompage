import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink } from "@/components/cta-link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | World of Gourmet",
  robots: {
    index: false,
    follow: false
  }
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gourmet-black px-5 pt-32 sm:px-8 lg:px-10">
      <section className="mx-auto max-w-4xl py-24">
        <p className="mb-6 inline-flex rounded-[8px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase text-gourmet-copper">
          Seite nicht gefunden
        </p>
        <h1 className="text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
          Diese Seite gibt es leider nicht.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-gourmet-bone">
          Finden Sie stattdessen passende Feinkost-Kategorien, Rezeptideen oder
          wechseln Sie direkt in den Onlineshop.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <CtaLink href="/sortiment">Kategorien ansehen</CtaLink>
          <CtaLink href="/rezepte-und-wissen" variant="secondary">
            Rezepte & Wissen
          </CtaLink>
        </div>
        <div className="mt-12 grid gap-3 text-sm text-gourmet-muted sm:grid-cols-3">
          <Link href="/kategorien/antipasti" className="transition duration-300 hover:text-gourmet-paper">
            Antipasti
          </Link>
          <Link href="/kategorien/salami-dauerwurst" className="transition duration-300 hover:text-gourmet-paper">
            Salami & Dauerwurst
          </Link>
          <Link href="/kategorien/suppen-konserven" className="transition duration-300 hover:text-gourmet-paper">
            Suppen & Konserven
          </Link>
        </div>
      </section>
    </main>
  );
}
