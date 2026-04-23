import Link from "next/link";
import { SectionShell } from "@/components/ui/section-shell";
import {
  createBreadcrumbSchema,
  createSeoMetadata,
  staticPageSeo
} from "@/lib/seo";

export const metadata = createSeoMetadata(staticPageSeo.faq);

type FaqItem = {
  question: string;
  answer: string;
  links?: Array<{ href: string; label: string }>;
};

type FaqGroup = {
  title: string;
  intro: string;
  items: FaqItem[];
};

const faqGroups: FaqGroup[] = [
  {
    title: "Brotzeit",
    intro: "Fragen zu einfacher Auswahl, passenden Kombinationen und Mengen fuer zuhause oder kleine Runden.",
    items: [
      {
        question: "Was brauche ich fuer eine einfache Brotzeit?",
        answer:
          "Planen Sie eine herzhafte Basis, eine milde Ergaenzung und etwas Frisches oder Eingelegtes: zum Beispiel Salami, Kaese, Antipasti und Brot.",
        links: [
          { href: "/fuer-die-brotzeit", label: "Brotzeit planen" },
          { href: "/kategorien/salami-dauerwurst", label: "Salami ansehen" }
        ]
      },
      {
        question: "Wie viel Belag plane ich pro Person?",
        answer:
          "Fuer eine kleine Brotzeit reichen meist 150-200 g Belag pro Person plus Brot. Wenn sie eine ganze Mahlzeit ersetzt, eher 200-250 g einplanen.",
        links: [{ href: "/fuer-die-brotzeit", label: "Mengenhilfe Brotzeit" }]
      },
      {
        question: "Welche Produkte passen zusammen, ohne dass die Platte ueberladen wirkt?",
        answer:
          "Eine klare Kombination ist besser als viele aehnliche Produkte: Salami + Kaese + Antipasti oder Hausmacher Wurst + Kaese + Brot.",
        links: [
          { href: "/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti", label: "Brotzeit-Ratgeber" },
          { href: "/kategorien/kaese", label: "Kaese ergaenzen" }
        ]
      },
      {
        question: "Welche Fehler sollte ich bei einer Brotzeit vermeiden?",
        answer:
          "Nicht nur kraeftige Produkte waehlen. Ein milder Ausgleich durch Kaese, Brot oder Antipasti macht die Auswahl besser essbar."
      }
    ]
  },
  {
    title: "Buffet",
    intro: "Planungshilfe fuer Gaeste, kalte Platten, Feiern und gut vorbereitbare Auswahl.",
    items: [
      {
        question: "Welche Feinkost eignet sich fuer ein kaltes Buffet?",
        answer:
          "Gut geeignet sind Produkte, die sich vorbereiten und portionieren lassen: Antipasti, Kaese, Salami, Schinken, Pasteten und Brot.",
        links: [
          { href: "/fuer-gaeste-und-buffet", label: "Buffet planen" },
          { href: "/kategorien/antipasti", label: "Antipasti auswaehlen" }
        ]
      },
      {
        question: "Wie viel Feinkost brauche ich fuer Gaeste?",
        answer:
          "Als Ergaenzung reichen oft 120-180 g pro Person. Wenn das Buffet eine Mahlzeit ersetzt, eher 200-250 g kalte Feinkost plus Brot und moegliche warme Bausteine planen.",
        links: [{ href: "/fuer-gaeste-und-buffet", label: "Mengen fuer Gaeste" }]
      },
      {
        question: "Was kann ich fuer ein Buffet vorbereiten?",
        answer:
          "Antipasti abtropfen lassen, Kaese und Wurst schneiden, Schalen bereitstellen und Brot separat vorbereiten. Warme Speisen erst kurz vor dem Servieren erhitzen.",
        links: [{ href: "/rezepte-und-wissen/feinkost-gaeste-buffet-einkaufsliste", label: "Buffet-Einkaufsliste" }]
      },
      {
        question: "Wie verhindere ich, dass ein Buffet unuebersichtlich wird?",
        answer:
          "Arbeiten Sie mit Gruppen: Antipasti in Schalen, Kaese separat, Wurst oder Schinken getrennt, Brot nicht unter feuchte Zutaten legen."
      }
    ]
  },
  {
    title: "Vorrat",
    intro: "Fragen zu haltbaren Produkten, schneller Kueche und sinnvoller Reserve fuer spontane Situationen.",
    items: [
      {
        question: "Welche Feinkost lohnt sich fuer den Vorrat?",
        answer:
          "Sinnvoll sind Produkte mit klarer Verwendung: Suppen, Konserven, Fertiggerichte und haltbare Wurstwaren.",
        links: [
          { href: "/rezepte-und-wissen/feinkost-vorrat-anlegen", label: "Vorrat planen" },
          { href: "/kategorien/suppen-konserven", label: "Suppen & Konserven" }
        ]
      },
      {
        question: "Was sollte ich fuer spontane Gaeste zuhause haben?",
        answer:
          "Ein kleines System reicht: eine haltbare Wurst, Kaese nach Bedarf, Brot oder Cracker und eine warme Reserve wie Suppe oder Fertiggericht.",
        links: [
          { href: "/kategorien/antipasti", label: "Antipasti" },
          { href: "/kategorien/fertiggerichte", label: "Fertiggerichte" }
        ]
      },
      {
        question: "Wie vermeide ich unnoetige Vorratskaeufe?",
        answer:
          "Kaufen Sie nur fuer konkrete Situationen: schnelle Mahlzeit, Brotzeit, Gaeste oder groessere Runde. Produkte ohne klaren Einsatz bleiben haeufiger liegen."
      },
      {
        question: "Sind Grossgebinde fuer private Haushalte sinnvoll?",
        answer:
          "Nur wenn Verbrauch, Lagerplatz und Haltbarkeit passen. Fuer kleine Haushalte sind mehrere flexible Produkte oft sinnvoller als ein grosses Gebinde.",
        links: [{ href: "/kategorien/grossgebinde", label: "Grossgebinde pruefen" }]
      }
    ]
  },
  {
    title: "Produkte",
    intro: "Kaufunsicherheit zu Kategorien, Kombinationen und verbindlichen Produktinformationen.",
    items: [
      {
        question: "Woran erkenne ich, welche Kategorie zuerst passt?",
        answer:
          "Starten Sie mit dem Anlass: Fuer Brotzeit meist Salami, Kaese oder Hausmacher Wurst. Fuer Gaeste Antipasti, Kaese, Schinken. Fuer Vorrat Suppen, Konserven oder Fertiggerichte.",
        links: [{ href: "/sortiment", label: "Kategorien vergleichen" }]
      },
      {
        question: "Was ist der Unterschied zwischen Ratgeber und Produktseite?",
        answer:
          "Ratgeber helfen bei Planung und Verwendung. Verbindliche Angaben zu Preis, Zutaten, Lagerung, Lieferung und Verfuegbarkeit stehen auf den jeweiligen Produktseiten im Shop.",
        links: [{ href: "/rechtliches", label: "Rechtliches und Shop-Hinweise" }]
      },
      {
        question: "Welche Produkte passen gut zu Antipasti?",
        answer:
          "Antipasti passen gut zu Kaese, Salami, Schinken, Pasteten und Brot. Fuer Buffet feuchte Antipasti besser in Schalen servieren.",
        links: [
          { href: "/kategorien/antipasti", label: "Antipasti" },
          { href: "/kategorien/kaese", label: "Kaese" }
        ]
      },
      {
        question: "Wann sind Fertiggerichte sinnvoll?",
        answer:
          "Wenn eine warme Mahlzeit planbar verfuegbar sein soll: bei wenig Zeit, im Vorrat, fuer Buero, Vereine oder als warme Ergaenzung zu kalten Platten.",
        links: [{ href: "/kategorien/fertiggerichte", label: "Fertiggerichte ansehen" }]
      }
    ]
  }
];

export default function FaqPage() {
  const allFaqs = faqGroups.flatMap((group) => group.items);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Startseite", href: "/" },
    { name: "FAQ", href: "/faq" }
  ]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-[#8ba631]/70 bg-gourmet-black px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 inline-flex rounded-[8px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase text-gourmet-copper">
            FAQ
          </p>
          <h1 className="max-w-5xl text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
            Fragen, die vor dem Feinkost-Einkauf wirklich helfen
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-gourmet-bone">
            Kurze Antworten zu Brotzeit, Buffet, Vorrat und Produkten: mit
            konkreter Orientierung, passenden Kategorien und klarer Trennung
            zwischen Ratgeber und verbindlichen Shop-Angaben.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/faq/kontakt"
              className="wog-btn wog-btn-secondary"
            >
              Allgemeine Anfrage senden
            </Link>
          </div>
        </div>
      </section>

      <SectionShell tone="black" withLine>
        <div className="grid gap-4 md:grid-cols-4">
          {faqGroups.map((group) => (
            <a
              key={group.title}
              href={`#${group.title.toLowerCase().replaceAll(" ", "-")}`}
              className="wog-surface wog-surface-interactive p-6"
            >
              <span className="text-xs font-semibold uppercase text-gourmet-copper">
                Thema
              </span>
              <span className="mt-2 block font-serif text-2xl text-gourmet-paper">
                {group.title}
              </span>
            </a>
          ))}
        </div>
      </SectionShell>

      {faqGroups.map((group, index) => (
        <SectionShell
          key={group.title}
          id={group.title.toLowerCase().replaceAll(" ", "-")}
          tone={index % 2 === 0 ? "ink" : "black"}
          bordered
        >
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                {group.title}
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                Haeufige Fragen zu {group.title}
              </h2>
              <p className="mt-6 text-base leading-8 text-gourmet-muted">
                {group.intro}
              </p>
            </div>

            <div className="grid gap-4">
              {group.items.map((faq) => (
                <article
                  key={faq.question}
                  className="wog-surface-soft p-6 sm:p-7"
                >
                  <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {faq.question}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                    {faq.answer}
                  </p>
                  {faq.links ? (
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      {faq.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="wog-text-link"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </SectionShell>
      ))}

      <SectionShell tone="black" withLine>
        <div className="wog-surface p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase text-gourmet-copper">
            Kontakt
          </p>
          <h2 className="mt-3 font-serif text-3xl text-gourmet-paper sm:text-4xl">
            Noch offen?
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-gourmet-muted">
            Fuer allgemeine Fragen zu Sortiment, Orientierung und Einkauf gibt es
            jetzt eine eigene Kontaktseite.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/faq/kontakt"
              className="wog-btn wog-btn-primary"
            >
              Zur Kontaktseite
            </Link>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
