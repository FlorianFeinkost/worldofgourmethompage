import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import {
  getHubArticle,
  hubArticles
} from "@/lib/content-hub-data";
import {
  createArticleSchema,
  createBreadcrumbSchema,
  createSeoMetadata
} from "@/lib/seo";

type HubArticlePageProps = {
  params: {
    slug: string;
  };
};

type ArticleUtilityData = {
  examples: Array<{
    title: string;
    situation: string;
    items: string[];
  }>;
  logic: Array<{
    if: string;
    then: string;
  }>;
  checklist: string[];
  decisionHelp: string[];
  mistakes: string[];
  extraFaqs: Array<{
    question: string;
    answer: string;
  }>;
};

const articleUtilityData: Record<string, ArticleUtilityData> = {
  "antipasti-platte": {
    examples: [
      { title: "Kleine Vorspeise", situation: "2-4 Personen", items: ["2 Antipasti", "Oliven", "Brot oder Grissini"] },
      { title: "Gästeplatte", situation: "4-8 Personen", items: ["Antipasti", "Salami", "Käse", "Schinken", "Brot separat"] },
      { title: "Buffet-Baustein", situation: "ab 8 Personen", items: ["Antipasti in Schalen", "Käse getrennt", "Wurst in kleinen Portionen"] }
    ],
    logic: [
      { if: "Wenn die Platte Vorspeise ist", then: "leichter planen: mehr Gemüse und Oliven, weniger Wurst und Käse." },
      { if: "Wenn sie eine Brotzeit ersetzt", then: "mehr sättigende Bausteine einplanen: Käse, Salami und Brot." },
      { if: "Wenn sie auf dem Buffet steht", then: "feuchte Antipasti in Schalen geben und kleinere Mengen nachlegen." }
    ],
    checklist: ["Antipasti abtropfen lassen", "Brot separat servieren", "milde und würzige Komponenten mischen", "Nachlegeportionen vorbereiten"],
    decisionHelp: ["Für Gäste: Antipasti + Käse + Salami", "Für Buffet: Antipasti in Schalen + Brot separat", "Für Vorrat: Suppen, Konserven oder Fertiggerichte planen"],
    mistakes: ["Ölige Komponenten direkt auf Brot legen", "nur salzige Produkte kombinieren", "eine Platte zu früh komplett anrichten"],
    extraFaqs: [
      { question: "Wie bleibt eine Antipasti-Platte länger ordentlich?", answer: "Feuchte Komponenten in kleine Schalen geben, Brot separat legen und lieber nachlegen als alles auf einmal anzurichten." },
      { question: "Welche Kategorie sollte ich zuerst öffnen?", answer: "Starten Sie mit Antipasti und ergänzen Sie danach Käse oder Salami, je nachdem ob die Platte milder oder herzhafter werden soll." }
    ]
  },
  "kaeseplatte-zusammenstellen": {
    examples: [
      { title: "Kleine Käseplatte", situation: "2-4 Personen", items: ["1 milder Käse", "1 kräftiger Käse", "Brot", "Antipasti"] },
      { title: "Gästeplatte", situation: "5-10 Personen", items: ["3-4 Käse", "Salami", "Schinken", "Brot", "eingelegte Begleiter"] },
      { title: "Buffet", situation: "ab 10 Personen", items: ["schnittfester Käse", "kleine Portionen", "Nachlegeplatte", "Antipasti getrennt"] }
    ],
    logic: [
      { if: "Wenn Käse Hauptbestandteil ist", then: "120-180 g pro Person planen und mehrere Texturen anbieten." },
      { if: "Wenn Käse nur Buffet-Baustein ist", then: "60-90 g pro Person reichen meist, weil weitere Speisen dazukommen." },
      { if: "Wenn Antipasti dabei sind", then: "ölige Produkte getrennt stellen, damit Käse und Brot nicht durchziehen." }
    ],
    checklist: ["mild bis kräftig sortieren", "Käse nicht eiskalt servieren", "Brot schlicht halten", "starke Begleiter sparsam einsetzen"],
    decisionHelp: ["Für Brotzeit: schnittfester Käse + Salami", "Für Gäste: milder und kräftiger Käse", "Für Buffet: gut greifbare Stücke"],
    mistakes: ["zu viele Käsesorten ohne Reihenfolge", "sehr ölige Begleiter direkt daneben", "zu große Stücke fürs Buffet"],
    extraFaqs: [
      { question: "Soll Käse vorgeschnitten werden?", answer: "Für Buffet sind kleine Stücke praktisch. Sehr weiche Käse bleiben besser als Stück mit Messer, damit die Platte sauber bleibt." },
      { question: "Was ist besser: viele Sorten oder wenige gute?", answer: "Meist sind wenige klar unterschiedliche Sorten hilfreicher als viele ähnliche Käse ohne erkennbare Struktur." }
    ]
  }
};

function getArticleUtilityData(article: {
  slug: string;
  title: string;
  relatedLinks: Array<{ href: string; label: string }>;
}): ArticleUtilityData {
  return (
    articleUtilityData[article.slug] ?? {
      examples: [
        { title: "Kleine Runde", situation: "2-4 Personen", items: ["eine Hauptkomponente", "eine passende Ergänzung", "Brot oder Beilage"] },
        { title: "Mittlere Runde", situation: "5-10 Personen", items: ["zwei bis drei Kategorien", "klare Portionen", "Nachschub bereithalten"] },
        { title: "Große Runde", situation: "ab 10 Personen", items: ["wiederholbare Komponenten", "Nachlegeportionen", "Vorratsreserve"] }
      ],
      logic: [
        { if: "Wenn der Ratgeber für Gäste genutzt wird", then: "servierbare und vorbereitbare Produkte bevorzugen." },
        { if: "Wenn Vorrat wichtig ist", then: "haltbare Produkte mit klarer Verwendung wählen." },
        { if: "Wenn die Auswahl fürs Buffet gedacht ist", then: "kleine Portionen planen und Nachlegen einrechnen." }
      ],
      checklist: ["Anlass klären", "Personenzahl grob festlegen", "Hauptkomponente wählen", "passende Ergänzung auswählen", "Produktdetails im Shop prüfen"],
      decisionHelp: [
        "Für Brotzeit: wenige herzhafte Bausteine statt großer Vielfalt.",
        "Für Gäste: vorbereitbare Produkte und klare Kombinationen.",
        "Für Vorrat: Haltbarkeit, Lagerung und realistischen Verbrauch prüfen."
      ],
      mistakes: ["zu viele ähnliche Produkte kaufen", "Mengen nur nach Artikelzahl planen", "verbindliche Produktangaben nicht prüfen"],
      extraFaqs: [
        { question: "Wie nutze ich diesen Ratgeber für den Einkauf?", answer: "Starten Sie mit Anlass und Personenzahl, wählen Sie danach eine Hauptkategorie und ergänzen Sie nur Produkte, die eine klare Rolle haben." },
        { question: "Welche Angaben muss ich vor dem Kauf prüfen?", answer: "Preis, Packungsgröße, Zutaten, Lagerung, Zubereitung und Verfügbarkeit stehen verbindlich auf den jeweiligen Produktseiten." }
      ]
    }
  );
}

export function generateStaticParams() {
  return hubArticles.map((article) => ({
    slug: article.slug
  }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: HubArticlePageProps): Metadata {
  const article = getHubArticle(params.slug);

  if (!article) {
    return {};
  }

  return createSeoMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    canonical: `/rezepte-und-wissen/${article.slug}`,
    type: "article",
    image: article.image,
    imageAlt: article.imageAlt
  });
}

export default function HubArticlePage({ params }: HubArticlePageProps) {
  const article = getHubArticle(params.slug);

  if (!article) {
    notFound();
  }

  const utility = getArticleUtilityData(article);
  const allFaqs = [...article.faqs, ...utility.extraFaqs];
  const breadcrumbItems = [
    { name: "Startseite", href: "/" },
    { name: "Rezepte & Wissen", href: "/rezepte-und-wissen" },
    { name: article.title, href: `/rezepte-und-wissen/${article.slug}` }
  ];
  const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);
  const articleSchema = createArticleSchema({
    headline: article.title,
    description: article.metaDescription,
    url: `/rezepte-und-wissen/${article.slug}`,
    image: article.image,
    keywords: [article.keyword, "Feinkost", "World of Gourmet"]
  });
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

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow="Rezepte & Wissen"
        title={article.title}
        description={article.description}
        mediaLabel={article.imageAlt}
        imageSrc={article.image}
        minHeight="compact"
        primaryCta={{
          href: article.ctaHref,
          label: article.ctaLabel
        }}
        secondaryCta={{
          href: "/rezepte-und-wissen",
          label: "Zum Content-Hub"
        }}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <SectionShell tone="ink" withLine>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <aside className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              In diesem Ratgeber
            </p>
            <nav aria-label="Artikelabschnitte" className="mt-5 grid gap-3">
              {article.sections.map((section) => (
                <a
                  key={section.heading}
                  href={`#${section.heading.toLowerCase().replaceAll(" ", "-")}`}
                  className="text-sm leading-6 text-gourmet-muted transition duration-300 hover:text-gourmet-paper"
                >
                  {section.heading}
                </a>
              ))}
            </nav>
            <div className="mt-8 border-t border-[#8ba631]/45 pt-6">
              <p className="text-xs font-semibold uppercase text-gourmet-copper">
                Passende Kategorien
              </p>
              <div className="mt-4 grid gap-3">
                {article.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-semibold leading-6 text-gourmet-muted transition duration-300 hover:text-gourmet-paper"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          <article className="prose prose-invert max-w-none">
            {article.sections.map((section) => (
              <section
                key={section.heading}
                id={section.heading.toLowerCase().replaceAll(" ", "-")}
                className="scroll-mt-28 border-b border-[#8ba631]/35 pb-10 last:border-b-0"
              >
                <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-6 grid gap-5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-8 text-gourmet-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </SectionShell>

      <SectionShell tone="charcoal" bordered>
        <div className="grid gap-12">
          <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Praxis
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                Konkrete Situationen und schnelle Entscheidungen
              </h2>
              <p className="mt-6 text-base leading-8 text-gourmet-muted">
                Nutzen Sie den Ratgeber nicht als Theorie, sondern als
                Planungshilfe: Anlass klären, Menge abschätzen, passende
                Kategorie wählen und erst dann Produkte vergleichen.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {utility.examples.map((example) => (
                <article
                  key={example.title}
                  className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-6"
                >
                  <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                    {example.situation}
                  </p>
                  <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {example.title}
                  </h3>
                  <ul className="mt-5 grid gap-2 text-sm leading-7 text-gourmet-muted">
                    {example.items.map((item) => (
                      <li key={item} className="rounded-[8px] bg-gourmet-black/45 px-4 py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Wenn X, dann Y
              </p>
              <div className="grid gap-4">
                {utility.logic.map((item) => (
                  <div key={item.if}>
                    <h3 className="font-serif text-xl leading-tight text-gourmet-paper">
                      {item.if}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                      {item.then}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Checkliste
              </p>
              <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
                {utility.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Entscheidungshilfe
              </p>
              <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
                {utility.decisionHelp.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Typische Fehler vermeiden
              </p>
              <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
                {utility.mistakes.map((mistake) => (
                  <li key={mistake}>{mistake}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Passende Kategorien
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {article.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-copper transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="black" bordered>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Fragen & Antworten
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Häufige Fragen zum Thema
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              Kurz beantwortet für Einkauf, Vorbereitung und Verwendung.
            </p>
          </div>

          <div className="grid gap-4">
            {allFaqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7"
              >
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {faq.question}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="charcoal">
        <div className="overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-black">
          <div className="grid lg:grid-cols-[0.64fr_0.36fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Passend zum Ratgeber
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                Die passende Feinkost-Kategorie ansehen
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gourmet-muted">
                Der Ratgeber hilft bei Planung und Verwendung. In der passenden
                Kategorie finden Sie die dazugehörige Auswahl und weitere
                Orientierung.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <CtaLink href={article.ctaHref}>{article.ctaLabel}</CtaLink>
                <CtaLink href="/sortiment" variant="secondary">
                  Sortiment ansehen
                </CtaLink>
              </div>
            </div>
            <div className="border-t border-[#8ba631]/70 bg-gourmet-ink p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <p className="text-sm uppercase text-gourmet-copper">
                World of Gourmet
              </p>
              <p className="mt-8 font-serif text-3xl leading-tight text-gourmet-paper">
                Ratgeber, Kategorien und Shop-Auswahl greifen bewusst
                ineinander.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
