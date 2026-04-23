import Link from "next/link";
import { CtaLink } from "@/components/cta-link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { hubArticles } from "@/lib/content-hub-data";
import {
  knowledgeArticles,
  knowledgeFaqs,
  recipes
} from "@/lib/recipes-knowledge-data";
import {
  getCategoryAnchorLabel,
  getKnowledgeAnchorLabel,
  slugFromCategoryHref
} from "@/lib/internal-links";
import {
  absoluteUrl,
  createArticleSchema,
  createBreadcrumbSchema,
  createSeoMetadata,
  staticPageSeo
} from "@/lib/seo";

export const metadata = createSeoMetadata(staticPageSeo.recipesKnowledge);

type RecipeUtility = {
  prepTime: string;
  cookTime: string;
  ingredients: string[];
  when: string;
  pairings: string[];
  variants: string[];
  mistakes: string[];
  storage: string[];
  shopProducts: Array<{ href: string; label: string }>;
};

const recipeUtilities: Record<string, RecipeUtility> = {
  "Mediterrane Antipasti-Platte mit Salami und Käse": {
    prepTime: "15 Minuten",
    cookTime: "0 Minuten",
    ingredients: [
      "300 g vorbereitete Antipasti-Auswahl, gut abgetropft",
      "150 g Salami oder Dauerwurst",
      "200 g Käse in Scheiben oder Würfeln",
      "100 g Schinken oder Pastete optional",
      "1 Baguette, Ciabatta oder 150 g Grissini"
    ],
    when:
      "Passt für Gäste, Brotzeit, Vorspeise oder Buffet, wenn ohne Kochen eine Platte entstehen soll.",
    pairings: ["milder Käse", "Salami oder Schinken", "Baguette", "Oliven oder eingelegte Begleiter"],
    variants: [
      "Für Buffet: Antipasti in Schalen geben und kleinere Portionen nachlegen.",
      "Für Brotzeit: Salami und Käse stärker gewichten, Antipasti nur als Begleiter.",
      "Für eine feinere Platte: Schinken und Pasteten ergänzen."
    ],
    mistakes: [
      "Antipasti nicht abtropfen lassen.",
      "Brot direkt unter ölige Komponenten legen.",
      "Nur sehr salzige Produkte kombinieren."
    ],
    storage: [
      "Antipasti, Käse und Wurst getrennt aufbewahren.",
      "Brot separat lagern, damit es nicht durchweicht.",
      "Geöffnete Produkte nach Herstellerangabe kühlen und verbrauchen."
    ],
    shopProducts: [
      { href: "/kategorien/antipasti", label: "Antipasti auswählen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami ergänzen" },
      { href: "/kategorien/kaese", label: "Käse für Platten" }
    ]
  },
  "Käse- und Schinkenplatte für Buffet oder Feier": {
    prepTime: "20 Minuten",
    cookTime: "0 Minuten",
    ingredients: [
      "350 g Käseauswahl",
      "250 g Schinken",
      "150 g Pasteten optional",
      "150 g Salami oder Dauerwurst optional",
      "200 g Antipasti",
      "1-2 Baguettes oder Brote"
    ],
    when:
      "Passt für Buffet, Feier oder Gäste, wenn eine kalte Platte gut vorbereitbar und nachlegbar sein soll.",
    pairings: ["Antipasti", "Brot", "Salami", "eingelegte Gurken oder Oliven"],
    variants: [
      "Für kleine Feiern: Käse, Schinken, Antipasti und Brot reichen oft.",
      "Für große Buffets: kleinere Portionen schneiden und Nachschub kühl bereithalten.",
      "Für eine herzhaftere Platte: Salami oder Hausmacher Wurst ergänzen."
    ],
    mistakes: [
      "Käse und Schinken zu früh ungekühlt bereitstellen.",
      "Platte zu voll legen, sodass Gäste schlecht zugreifen können.",
      "Feuchte Begleiter direkt neben Brot platzieren."
    ],
    storage: [
      "Käse, Schinken und Pasteten getrennt verpacken.",
      "Nachlegeportionen gekühlt bereithalten.",
      "Reste kritisch prüfen, wenn sie lange auf dem Buffet standen."
    ],
    shopProducts: [
      { href: "/kategorien/kaese", label: "Käse für Platten" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten" },
      { href: "/kategorien/antipasti", label: "Antipasti dazu" }
    ]
  }
};

function getRecipeUtility(recipe: {
  title: string;
  time: string;
  categoryHref: string;
  ingredients: string[];
}): RecipeUtility {
  return (
    recipeUtilities[recipe.title] ?? {
      prepTime: "10 Minuten",
      cookTime: recipe.time.includes("20") || recipe.time.includes("25") ? "10-15 Minuten" : "0-10 Minuten",
      ingredients: recipe.ingredients.map((ingredient, index) =>
        index === 0 ? `${ingredient}: 1 Packung oder 1 Glas nach Produktangabe` : `${ingredient}: nach Bedarf passend zur Personenzahl`
      ),
      when:
        "Passt, wenn mit wenigen Feinkost-Bausteinen schnell eine Mahlzeit, Beilage oder Platte entstehen soll.",
      pairings: ["Brot oder Baguette", "Antipasti", "Käse", "Salat oder eingelegte Begleiter"],
      variants: [
        "Für Gäste: Zutaten kleiner portionieren und nachlegen.",
        "Für Vorrat: haltbare Komponenten bevorzugen.",
        "Für Brotzeit: warme Bestandteile reduzieren und kalte Begleiter stärker einplanen."
      ],
      mistakes: [
        "Alle Komponenten gleichzeitig mischen, obwohl getrenntes Anrichten frischer bleibt.",
        "Produktangaben zu Zubereitung und Lagerung nicht prüfen.",
        "Zu viele ähnliche Begleiter verwenden."
      ],
      storage: [
        "Reste getrennt verpacken.",
        "Kühlpflichtige Produkte nach Herstellerangabe lagern.",
        "Warme Bestandteile vor dem Verstauen vollständig abkühlen lassen."
      ],
      shopProducts: [
        { href: recipe.categoryHref, label: "Passende Kategorie ansehen" },
        { href: "/kategorien/antipasti", label: "Antipasti ergänzen" },
        { href: "/kategorien/kaese", label: "Käse kombinieren" }
      ]
    }
  );
}

export default function RecipesAndKnowledgePage() {
  const recipeSchema = recipes.map((recipe) => ({
    ...(() => {
      const utility = getRecipeUtility(recipe);

      return {
        prepTime: utility.prepTime,
        cookTime: utility.cookTime,
        recipeIngredient: utility.ingredients
      };
    })(),
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    recipeYield: recipe.serves,
    totalTime: recipe.time,
    recipeInstructions: recipe.steps.map((step) => ({
      "@type": "HowToStep",
      text: step
    }))
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: knowledgeFaqs.map((faq) => ({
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
    { name: "Rezepte & Wissen", href: "/rezepte-und-wissen" }
  ]);
  const articleListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Feinkost-Ratgeber",
    itemListElement: hubArticles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      description: article.description,
      url: absoluteUrl(`/rezepte-und-wissen/${article.slug}`)
    }))
  };
  const articleSchema = createArticleSchema({
    headline: "Feinkost-Wissen, Rezepte und Vorrat planen",
    description:
      "Ratgeberseite mit Rezeptideen, Warenkunde und praktischen Hinweisen für Feinkost, Gäste, Buffet, Grillabend und Vorrat.",
    url: "/rezepte-und-wissen",
    image: "/images/categories/grill-saison.jpeg",
    keywords: [
      "Feinkost-Wissen",
      "Rezepte",
      "Antipasti",
      "Salami",
      "Käse",
      "Fertiggerichte",
      "Vorrat"
    ]
  });

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="relative isolate overflow-hidden border-b border-[#8ba631]/70 bg-gourmet-black pt-28 sm:pt-32">
        <div className="absolute inset-y-0 right-0 z-0 w-full lg:w-[74%]">
          <ResponsiveImage
            src="/images/categories/grill-saison.jpeg"
            alt="Feinkostauswahl für Grillabend, Gartenfest und Buffet"
            priority
            sizes="(min-width: 1024px) 74vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(36,36,36,0.92)_0%,rgba(36,36,36,0.78)_28%,rgba(36,36,36,0.34)_68%,rgba(36,36,36,0.12)_100%)]" />
        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(36,36,36,0.56)_0%,rgba(36,36,36,0.12)_42%,rgba(36,36,36,0.74)_100%)]" />
        <div className="absolute inset-y-0 left-0 z-10 hidden w-[24%] bg-gourmet-black lg:block" />
        <div className="relative z-20 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="mb-6 inline-flex rounded-[8px] border border-[#8ba631]/80 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase text-gourmet-copper">
              Rezepte und Wissen
            </p>
            <h1 className="text-balance font-serif text-4xl leading-[1.04] text-gourmet-paper sm:text-5xl lg:text-6xl">
              Grillideen, Feinkostwissen und Rezepte mit klarer Verwendung.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-gourmet-bone">
              Entdecken Sie einfache Ideen für die kommende Grillsaison:
              warme Fertiggerichte als schnelle Beilage, Antipasti, Salami,
              Käse, Schinken und Vorratsprodukte für entspannte Abende mit
              Gästen. Dazu finden Sie praktische Warenkunde und direkte Links
              zu passenden Kategorien im Onlineshop.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <CtaLink href="#ratgeber">Ratgeber ansehen</CtaLink>
              <CtaLink href="https://worldofgourmet.de" variant="secondary">
                Zum Onlineshop
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <SectionShell id="ratgeber" tone="ink" withLine>
        <SectionHeading
          eyebrow="Content-Hub"
          title="Ratgeber für Feinkost, Brotzeit, Buffet und Vorrat"
          description="Ausführliche Artikel helfen bei Planung, Mengen, Kombinationen und Einkauf. Jeder Ratgeber führt zu passenden Kategorien im Shop."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {hubArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/rezepte-und-wissen/${article.slug}`}
              className="flex min-h-80 flex-col justify-between rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70 sm:p-7"
            >
              <div>
                <div className="mb-5 flex flex-wrap gap-2 text-xs uppercase text-gourmet-copper">
                  <span className="rounded-[8px] border border-[#8ba631]/75 px-3 py-1">
                    {article.priority}
                  </span>
                  <span className="rounded-[8px] border border-[#8ba631]/75 px-3 py-1">
                    Ratgeber
                  </span>
                </div>
                <h2 className="font-serif text-3xl leading-tight text-gourmet-paper">
                  {article.title}
                </h2>
                <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                  {article.description}
                </p>
              </div>
              <span className="mt-8 inline-flex w-fit border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper">
                Ratgeber lesen
              </span>
            </Link>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="rezepte" tone="ink" withLine>
        <SectionHeading
          eyebrow="Rezeptideen"
          title="Grillrezepte, schnelle Teller und passende Ware"
          description="Diese Ideen lassen sich schnell umsetzen, passen zur Grillsaison und führen direkt zu passenden Kategorien oder Shop-Bereichen."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {recipes.map((recipe) => {
            const utility = getRecipeUtility(recipe);

            return (
              <article
                key={recipe.title}
                className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-7 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70 sm:p-8"
              >
                <div className="flex flex-wrap gap-3 text-xs uppercase text-gourmet-copper">
                  <span className="rounded-[8px] border border-[#8ba631]/75 px-3 py-1">
                    Vorbereitung: {utility.prepTime}
                  </span>
                  <span className="rounded-[8px] border border-[#8ba631]/75 px-3 py-1">
                    Zubereitung: {utility.cookTime}
                  </span>
                  <span className="rounded-[8px] border border-[#8ba631]/75 px-3 py-1">
                    {recipe.serves}
                  </span>
                </div>
                <h2 className="mt-6 font-serif text-3xl leading-tight text-gourmet-paper">
                  {recipe.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {recipe.description}
                </p>

                <div className="mt-6 rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/70 p-5">
                  <p className="text-xs font-semibold uppercase text-gourmet-copper">
                    Wann passt dieses Rezept?
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                    {utility.when}
                  </p>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Zutaten mit Mengen
                    </p>
                    <ul className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {utility.ingredients.map((ingredient) => (
                        <li key={ingredient}>- {ingredient}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Schritt-für-Schritt
                    </p>
                    <ol className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {recipe.steps.map((step, index) => (
                        <li key={step}>
                          {index + 1}. {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <div className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/60 p-5">
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Was passt dazu?
                    </p>
                    <ul className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {utility.pairings.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/60 p-5">
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Varianten
                    </p>
                    <ul className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {utility.variants.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/60 p-5">
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Fehler vermeiden
                    </p>
                    <ul className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {utility.mistakes.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/60 p-5">
                    <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                      Vorbereitung / Aufbewahrung
                    </p>
                    <ul className="grid gap-2 text-sm leading-6 text-gourmet-muted">
                      {utility.storage.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink/70 p-5">
                  <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                    Passende Produkte aus dem Sortiment
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {utility.shopProducts.map((product) => (
                      <Link
                        key={product.href}
                        href={product.href}
                        className="rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-copper transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                      >
                        {product.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CtaLink href={recipe.categoryHref} variant="secondary">
                    {getCategoryAnchorLabel(slugFromCategoryHref(recipe.categoryHref))}
                  </CtaLink>
                  <CtaLink href={recipe.shopHref}>Passende Ware im Onlineshop</CtaLink>
                </div>
              </article>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell tone="black" bordered>
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Warenkunde
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Wissen rund um Feinkost, Vorrat und Verwendung
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              Gute Feinkost beginnt mit der passenden Auswahl. Diese Hinweise
              helfen bei Einkauf, Kombination und Planung für Alltag, Gäste,
              Vereine und Gastronomie.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {knowledgeArticles.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
              >
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {article.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {article.description}
                </p>
                <span className="mt-6 inline-flex border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper">
                  {getKnowledgeAnchorLabel(article.title)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="charcoal">
        <SectionHeading
          eyebrow="Fragen & Antworten"
          title="Häufige Fragen zu Rezepten und Feinkost"
          description="Kurze Antworten für Einkauf, Vorrat und Kombination."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-4">
          {knowledgeFaqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-[8px] border border-gourmet-line bg-gourmet-black/[0.46] p-6 sm:p-7"
            >
              <h2 className="font-serif text-2xl leading-tight text-gourmet-paper">
                {faq.question}
              </h2>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="black">
        <div className="overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-ink">
          <div className="grid lg:grid-cols-[0.62fr_0.38fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Jetzt einkaufen
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                Passende Zutaten im Onlineshop entdecken
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gourmet-muted">
                Wechseln Sie direkt zu Antipasti, Salami, Hausmacher Wurst,
                Käse, Fertiggerichten, Konserven oder Großgebinden und stellen
                Sie Ihre Auswahl zusammen.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <CtaLink href="/sortiment">Feinkost-Kategorien ansehen</CtaLink>
                <CtaLink href="https://worldofgourmet.de" variant="secondary">
                  Zum Onlineshop
                </CtaLink>
              </div>
            </div>
            <div className="border-t border-[#8ba631]/70 bg-gourmet-charcoal p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <p className="text-sm uppercase text-gourmet-copper">
                Rezeptidee starten
              </p>
              <p className="mt-8 font-serif text-3xl leading-tight text-gourmet-paper">
                Eine gute Platte beginnt mit wenigen passenden Spezialitäten.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
