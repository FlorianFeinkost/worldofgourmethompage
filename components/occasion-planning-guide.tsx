import Link from "next/link";
import { CtaLink } from "@/components/cta-link";
import { SectionShell } from "@/components/ui/section-shell";

type PlanningExample = {
  title: string;
  people: string;
  items: string[];
};

type OccasionPlanningGuideProps = {
  variant: "guests" | "brotzeit";
};

const content = {
  guests: {
    eyebrow: "Planungshilfe",
    title: "So stellen Sie ein Buffet richtig zusammen",
    intro:
      "Beginnen Sie mit der Personenzahl. Danach wählen Sie 3-4 Kategorien, berechnen die Mengen und legen fest, welche Produkte zusammen auf eine Platte gehören.",
    steps: [
      "Anzahl Personen bestimmen: 4-6, 8-12 oder 15+ Personen.",
      "Kategorien wählen: Antipasti, Käse, Salami oder Schinken und Brot.",
      "Mengen pro Person berechnen und bei warmen Speisen die kalten Mengen reduzieren.",
      "Kombinationen planen: mediterran, herzhaft oder gemischt.",
      "Nicht alles sofort aufstellen: kleine Platten anrichten und nachlegen."
    ],
    examples: [
      {
        title: "Kleines Buffet",
        people: "4-6 Personen",
        items: ["3-4 Antipasti", "2 Käse", "2 Wurstsorten", "Brot", "optional Schinken oder Pastete"]
      },
      {
        title: "Mittleres Buffet",
        people: "8-12 Personen",
        items: ["5-6 Antipasti", "3-4 Käse", "3-4 Wurstsorten", "Brot", "Extras wie Schinken oder Pasteten"]
      },
      {
        title: "Großes Buffet",
        people: "15+ Personen",
        items: ["6-8 Antipasti", "4-5 Käse", "4-5 Wurstsorten", "Brot in Körben", "Nachlegeplatten vorbereiten"]
      }
    ] as PlanningExample[],
    recommendation: {
      title: "Unsere einfache Buffet-Empfehlung",
      intro: "Wenn Sie unsicher sind, starten Sie mit dieser Basis. Sie funktioniert für die meisten Gäste-Buffets und lässt sich leicht erweitern.",
      items: ["4 Antipasti", "3 Käse", "3 Wurstsorten", "Brot"],
      note: "Für mehr Personen nicht alles größer machen, sondern Nachlegeportionen vorbereiten."
    },
    checklist: [
      "Personenzahl festlegen.",
      "3-4 Kategorien wählen.",
      "Mengen pro Person berechnen.",
      "Mediterran, herzhaft oder gemischt kombinieren.",
      "Brot und feuchte Komponenten getrennt servieren."
    ],
    shoppingList: [
      "Antipasti oder eingelegte Spezialitäten",
      "Käse für Platten",
      "Salami, Dauerwurst oder Schinken",
      "Pasteten für feinere Ergänzung",
      "Brot oder einfache Beilagen",
      "Suppen oder Fertiggerichte, wenn eine warme Komponente gebraucht wird"
    ],
    amounts: [
      "Antipasti: 60-80 g pro Person.",
      "Käse: 50-80 g pro Person.",
      "Wurst oder Schinken: 50-100 g pro Person.",
      "Brot: 150-250 g pro Person.",
      "Weniger ist oft besser als zu viel: lieber nachlegen als Platten überladen."
    ],
    combinations: [
      "Mediterran: Antipasti + Käse + Oliven.",
      "Herzhaft: Wurst + Käse + Brot.",
      "Gemischt: Antipasti + Wurst + Käse."
    ],
    mistakes: [
      "Zu viele ähnliche Produkte: pro Kategorie lieber klare Unterschiede wählen.",
      "Falsche Mengen: Antipasti, Käse, Wurst und Brot getrennt berechnen.",
      "Keine Struktur: Antipasti, Käse, Wurst und Brot getrennt anrichten.",
      "Nur schwere Speisen: immer eine leichtere Komponente wie Antipasti oder Oliven ergänzen.",
      "Keine Kombinationen: jede Platte braucht mindestens eine milde und eine herzhafte Komponente."
    ],
    ctas: [
      { href: "/kategorien/antipasti", label: "Antipasti für Gäste wählen" },
      { href: "/kategorien/kaese", label: "Käse für Platten ansehen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst ergänzen" },
      { href: "/fuer-die-brotzeit", label: "Brotzeit für kleinere Runden planen" },
      { href: "/rezepte-und-wissen/feinkost-gaeste-buffet-einkaufsliste", label: "Ratgeber zur Einkaufsliste" }
    ]
  },
  brotzeit: {
    eyebrow: "Planungshilfe",
    title: "So planen Sie eine Brotzeit richtig",
    intro:
      "Eine gute Brotzeit braucht keine lange Liste. Entscheidend ist eine klare Basis aus Wurst oder Käse, ein passender Ausgleich und eine Menge, die zum Anlass passt.",
    steps: [
      "Anlass festlegen: Alltag, kleine Runde, Gäste oder größere Brotzeitplatte.",
      "Herzhafte Basis wählen: Salami, Hausmacher Wurst oder Schinken.",
      "Milde Ergänzung einplanen: Käse oder Pastete.",
      "Kontrast ergänzen: Antipasti, Gurken oder eingelegte Begleiter.",
      "Brot und Nachlegeportionen getrennt bereithalten."
    ],
    examples: [
      {
        title: "Kleine Runde",
        people: "2-4 Personen",
        items: ["1 Wurstkomponente", "1 Käsekomponente", "Antipasti oder eingelegte Begleiter"]
      },
      {
        title: "Mittlere Runde",
        people: "5-10 Personen",
        items: ["Salami oder Hausmacher Wurst", "2 Käsekomponenten", "Schinken oder Pasteten", "Antipasti", "Brot"]
      },
      {
        title: "Große Runde",
        people: "ab 10 Personen",
        items: ["schnittfeste Wurst", "Käse in Portionen", "Antipasti in Schalen", "Brot getrennt", "Vorratsprodukte als Reserve"]
      }
    ] as PlanningExample[],
    shoppingList: [
      "Salami oder Dauerwurst",
      "Käse",
      "Hausmacher Wurst oder Schinken",
      "Antipasti als Begleiter",
      "Brot",
      "optional Suppen oder Konserven als warme Ergänzung"
    ],
    amounts: [
      "Kleine Brotzeit: ca. 150-200 g Belag pro Person plus Brot.",
      "Brotzeitplatte für Gäste: ca. 200-250 g pro Person, wenn sie eine Mahlzeit ersetzt.",
      "Als Buffet-Baustein: ca. 80-150 g pro Person.",
      "Bei vielen Komponenten einzelne Mengen reduzieren."
    ],
    combinations: [
      "Salami + Käse + Antipasti für eine schnelle klassische Brotzeit.",
      "Hausmacher Wurst + Käse + Brot für eine rustikale Auswahl.",
      "Schinken + Pasteten + Antipasti, wenn die Platte feiner wirken soll."
    ],
    mistakes: [
      "Nur kräftige Produkte wählen und keinen milden Ausgleich anbieten.",
      "Zu viele Wurstsorten kaufen, die sich kaum unterscheiden.",
      "Antipasti als Hauptmenge planen, obwohl sie nur begleiten sollen.",
      "Brot zu früh offen schneiden und trocken werden lassen."
    ],
    ctas: [
      { href: "/kategorien/salami-dauerwurst", label: "Salami für Brotzeit wählen" },
      { href: "/kategorien/kaese", label: "Käse ergänzen" },
      { href: "/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti", label: "Brotzeit-Ratgeber lesen" }
    ]
  }
};

export function OccasionPlanningGuide({ variant }: OccasionPlanningGuideProps) {
  const data = content[variant];

  return (
    <SectionShell tone="black" withLine>
      <div className="grid gap-12">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              {data.eyebrow}
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              {data.title}
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              {data.intro}
            </p>
          </div>
          <ol className="grid gap-3">
            {data.steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-4 rounded-[8px] border border-gourmet-line bg-gourmet-ink p-5 text-sm leading-7 text-gourmet-muted"
              >
                <span className="text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {data.examples.map((example) => (
            <article
              key={example.title}
              className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6"
            >
              <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                {example.people}
              </p>
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                {example.title}
              </h3>
              <ul className="mt-5 grid gap-2 text-sm leading-7 text-gourmet-muted">
                {example.items.map((item) => (
                  <li key={item} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {"recommendation" in data ? (
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Empfehlung
              </p>
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                {data.recommendation.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {data.recommendation.intro}
              </p>
              <ul className="mt-5 grid gap-2 text-sm leading-7 text-gourmet-muted sm:grid-cols-2">
                {data.recommendation.items.map((item) => (
                  <li key={item} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-6 text-gourmet-muted">
                {data.recommendation.note}
              </p>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Buffet schnell planen
              </p>
              <ul className="grid gap-2 text-sm leading-7 text-gourmet-muted">
                {data.checklist.map((item) => (
                  <li key={item} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Konkrete Einkaufsliste
            </p>
            <ul className="grid gap-2 text-sm leading-7 text-gourmet-muted sm:grid-cols-2">
              {data.shoppingList.map((item) => (
                <li key={item} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Mengen pro Person
            </p>
            <ul className="grid gap-2 text-sm leading-7 text-gourmet-muted">
              {data.amounts.map((amount) => (
                <li key={amount} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                  {amount}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Was passt gut zusammen?
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
              {data.combinations.map((combination) => (
                <li key={combination}>{combination}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Typische Fehler vermeiden
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
              {data.mistakes.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Direkt weiter planen
            </p>
            <div className="grid gap-3">
              {data.ctas.map((cta, index) =>
                index === 0 ? (
                  <CtaLink key={cta.href} href={cta.href} variant="secondary">
                    {cta.label}
                  </CtaLink>
                ) : (
                  <Link
                    key={cta.href}
                    href={cta.href}
                    className="rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-copper transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                  >
                    {cta.label}
                  </Link>
                )
              )}
            </div>
          </article>
        </div>
      </div>
    </SectionShell>
  );
}
