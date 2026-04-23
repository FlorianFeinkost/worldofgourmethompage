import Image from "next/image";
import Link from "next/link";
import { CtaLink } from "@/components/cta-link";
import { SectionShell } from "@/components/ui/section-shell";
import { legalGroups, legalLinks } from "@/lib/legal-links";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createSeoMetadata,
  staticPageSeo
} from "@/lib/seo";

export const metadata = createSeoMetadata({
  ...staticPageSeo.legal,
  image: "/images/rechtliches/rechtliches-hero.jpeg",
  imageAlt: "Rechtliches bei World of Gourmet"
});

export default function LegalPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Startseite", href: "/" },
    { name: "Rechtliches", href: "/rechtliches" }
  ]);
  const legalSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Rechtliches",
    description:
      "Zentrale Uebersicht der rechtlichen Informationen und Servicehinweise von World of Gourmet.",
    url: absoluteUrl("/rechtliches"),
    inLanguage: "de-DE",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: legalLinks.map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: link.title,
        url: link.href
      }))
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, legalSchema]) }}
      />

      <section className="relative overflow-hidden border-b border-[#8ba631]/70 bg-gourmet-black px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <Image
          src="/images/rechtliches/rechtliches-hero.jpeg"
          alt="Rechtliches bei World of Gourmet"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121311] via-[#121311]/88 to-[#121311]/42" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 inline-flex rounded-[8px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase text-gourmet-copper">
            Rechtliches
          </p>
          <h1 className="max-w-5xl text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
            Rechtliche Informationen und Servicehinweise
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-gourmet-bone">
            Alle wichtigen rechtlichen und servicebezogenen Bereiche jetzt direkt
            innerhalb der Website: von Impressum und Datenschutz bis zu Versand,
            Zahlungsarten und weiteren Hinweisen.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <CtaLink href="/rechtliches/impressum" className="sm:min-w-52">
              Impressum lesen
            </CtaLink>
            <CtaLink
              href="/rechtliches/datenschutz"
              variant="secondary"
              className="sm:min-w-52"
            >
              Datenschutz lesen
            </CtaLink>
          </div>
        </div>
      </section>

      <SectionShell tone="black" withLine>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Interne Struktur
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Rechtliches bleibt jetzt komplett auf dieser Website.
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              Diese Seite buendelt alle relevanten Rechts- und Servicebereiche in
              einer eigenen Unterseiten-Struktur. Fuer allgemeine Fragen gibt es
              unter FAQ einen eigenen Kontaktbereich.
            </p>
          </div>

          <div className="wog-surface p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Schnellzugriff
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {legalLinks.slice(0, 6).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-[10px] border border-white/10 bg-gourmet-black/30 px-4 py-3 text-sm font-semibold text-gourmet-bone transition duration-300 hover:border-[#8ba631]/28 hover:text-gourmet-paper"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ink" bordered>
        <div className="grid gap-12">
          {legalGroups.map((group) => {
            const links = legalLinks.filter((link) => link.group === group);

            return (
              <section key={group}>
                <div className="mb-6 flex flex-col gap-3 border-b border-[#8ba631]/55 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase text-gourmet-copper">
                      World of Gourmet
                    </p>
                    <h2 className="mt-2 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
                      {group}
                    </h2>
                  </div>
                  <p className="max-w-xl text-sm leading-7 text-gourmet-muted">
                    Die einzelnen Themen sind jetzt als interne Unterseiten in
                    Rechtliches gegliedert.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {links.map((link) => (
                    <article
                      key={link.href}
                      className="wog-surface flex min-h-56 flex-col p-6"
                    >
                      <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                        {link.title}
                      </h3>
                      <p className="mt-4 grow text-sm leading-7 text-gourmet-muted">
                        {link.description}
                      </p>
                      <Link
                        href={link.href}
                        className="wog-text-link mt-6"
                      >
                        Unterseite oeffnen
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell tone="black">
        <div className="wog-surface grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Fragen offen?
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
              Fuer allgemeine Fragen gibt es jetzt den eigenen Kontaktbereich unter FAQ.
            </h2>
          </div>
          <Link
            href="/faq/kontakt"
            className="wog-btn wog-btn-secondary"
          >
            Allgemeine Anfrage
          </Link>
        </div>
      </SectionShell>
    </main>
  );
}
