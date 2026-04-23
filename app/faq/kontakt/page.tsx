import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./ContactForm";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createSeoMetadata,
  siteUrl
} from "@/lib/seo";

const pageSeo = {
  title: "Kontakt | World of Gourmet",
  description:
    "Allgemeine Kontaktseite fuer Fragen zu Sortiment, Einkauf, Orientierung und allgemeinen Anliegen bei World of Gourmet.",
  canonical: "/faq/kontakt",
  type: "website" as const,
  image: "/images/hero/hero-bild-2.jpeg",
  imageAlt: "World of Gourmet Kontakt"
};

export const metadata: Metadata = createSeoMetadata(pageSeo);

export default function ContactPage() {
  const schema = [
    createBreadcrumbSchema([
      { name: "Startseite", href: "/" },
      { name: "FAQ", href: "/faq" },
      { name: "Kontakt", href: "/faq/kontakt" }
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": absoluteUrl("/faq/kontakt#webpage"),
      name: pageSeo.title,
      description: pageSeo.description,
      url: absoluteUrl("/faq/kontakt"),
      inLanguage: "de-DE",
      isPartOf: {
        "@id": `${siteUrl}/#website`
      }
    }
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-b border-[#8ba631]/70 bg-gourmet-black px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 inline-flex rounded-[8px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase text-gourmet-copper">
            Kontakt
          </p>
          <h1 className="max-w-5xl text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
            Allgemeine Fragen direkt an World of Gourmet senden
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-gourmet-bone">
            Fuer allgemeine Anliegen rund um Sortiment, Einkauf und Orientierung
            koennen Sie uns hier direkt schreiben.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/faq"
              className="wog-btn wog-btn-secondary"
            >
              Zur FAQ
            </Link>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
