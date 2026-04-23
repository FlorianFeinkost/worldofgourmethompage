import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionShell } from "@/components/ui/section-shell";
import { getLegalLink, legalLinks } from "@/lib/legal-links";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createSeoMetadata,
  siteUrl
} from "@/lib/seo";

type LegalDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return legalLinks.map((link) => ({ slug: link.slug }));
}

export function generateMetadata({ params }: LegalDetailPageProps): Metadata {
  const entry = getLegalLink(params.slug);

  if (!entry) {
    return {};
  }

  return createSeoMetadata({
    title: `${entry.title} | World of Gourmet`,
    description: entry.description,
    canonical: entry.href,
    type: "website",
    image: "/images/rechtliches/rechtliches-hero.jpeg",
    imageAlt: entry.title
  });
}

export default function LegalDetailPage({ params }: LegalDetailPageProps) {
  const entry = getLegalLink(params.slug);

  if (!entry) {
    notFound();
  }

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Startseite", href: "/" },
    { name: "Rechtliches", href: "/rechtliches" },
    { name: entry.title, href: entry.href }
  ]);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl(`${entry.href}#webpage`),
    name: `${entry.title} | World of Gourmet`,
    description: entry.description,
    url: absoluteUrl(entry.href),
    inLanguage: "de-DE",
    isPartOf: {
      "@id": `${siteUrl}/#website`
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, pageSchema]) }}
      />

      <section className="relative overflow-hidden border-b border-[#8ba631]/70 bg-gourmet-black px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <Image
          src="/images/rechtliches/rechtliches-hero.jpeg"
          alt={entry.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121311] via-[#121311]/88 to-[#121311]/42" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 inline-flex rounded-[10px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gourmet-copper">
            {entry.group}
          </p>
          <h1 className="max-w-5xl text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
            {entry.title}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-gourmet-bone">
            {entry.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/rechtliches" className="wog-btn wog-btn-secondary">
              Zur Uebersicht Rechtliches
            </Link>
            <Link href="/faq/kontakt" className="wog-btn wog-btn-secondary">
              Allgemeine Anfrage
            </Link>
          </div>
        </div>
      </section>

      <SectionShell tone="ink" bordered>
        <div className="grid gap-4 lg:grid-cols-2">
          {entry.sections.map((section) => (
            <article key={section.title} className="wog-surface p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gourmet-copper">
                World of Gourmet
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper">
                {section.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-gourmet-muted">
                {section.text}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="black">
        <div className="wog-surface grid gap-6 p-7 sm:p-8 lg:grid-cols-[0.65fr_0.35fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gourmet-copper">
              Weitere Bereiche
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
              Rechtliches und Service bleiben innerhalb der Website.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-gourmet-muted">
              Fuer allgemeine Rueckfragen gibt es unter FAQ einen eigenen Kontaktbereich.
            </p>
          </div>
          <div className="grid gap-3">
            <Link href="/faq/kontakt" className="wog-btn wog-btn-primary">
              Allgemeine Anfrage
            </Link>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
