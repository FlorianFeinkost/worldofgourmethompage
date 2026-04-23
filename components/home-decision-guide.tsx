import Link from "next/link";

const decisionPaths = [
  {
    situation: "Wenn Brotzeit geplant ist",
    recommendation:
      "starten Sie mit Salami oder Hausmacher Wurst, ergänzen Käse und setzen Antipasti nur als Begleiter ein.",
    href: "/fuer-die-brotzeit",
    linkLabel: "Brotzeit gezielt planen"
  },
  {
    situation: "Wenn Gäste kommen",
    recommendation:
      "wählen Sie Produkte, die sich vorbereiten und gemeinsam servieren lassen: Antipasti, Käse, Schinken, Pasteten und Brot.",
    href: "/fuer-gaeste-und-buffet",
    linkLabel: "Feinkost für Gäste ansehen"
  },
  {
    situation: "Wenn Vorrat wichtig ist",
    recommendation:
      "setzen Sie auf haltbare Bausteine wie Suppen, Konserven, Fertiggerichte und schnittfeste Wurstwaren.",
    href: "/rezepte-und-wissen/feinkost-vorrat-anlegen",
    linkLabel: "Vorrat sinnvoll aufbauen"
  }
];

const examples = [
  {
    title: "Beispiel-Brotzeit",
    description: "Für einen einfachen Abend zuhause oder eine kleine Runde.",
    amount:
      "Richtwert: 120-180 g herzhafte Feinkost pro Person, wenn Brot und Beilagen dabei sind.",
    items: ["Salami oder Dauerwurst", "Käse", "Antipasti als Begleiter"],
    href: "/kategorien/salami-dauerwurst",
    linkLabel: "Salami & Dauerwurst auswählen",
    guideHref: "/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti",
    guideLabel: "Brotzeit-Kombinationen lesen"
  },
  {
    title: "Beispiel-Buffet",
    description: "Für Gäste, wenn kalte Platten vorbereitet werden sollen.",
    amount:
      "Richtwert: 180-250 g Feinkost pro Person, wenn es ein Hauptbestandteil des Buffets ist.",
    items: ["Antipasti", "Käse", "Schinken", "Pasteten", "Brot oder einfache Beilagen"],
    href: "/kategorien/antipasti",
    linkLabel: "Mit Antipasti starten",
    guideHref: "/rezepte-und-wissen/feinkost-gaeste-buffet-einkaufsliste",
    guideLabel: "Buffet-Einkaufsliste nutzen"
  },
  {
    title: "Beispiel-Vorrat",
    description: "Für Tage mit wenig Zeit oder spontane Bewirtung.",
    amount:
      "Richtwert: 3-5 haltbare Bausteine reichen als Grundausstattung für schnelle Mahlzeiten.",
    items: ["Suppen", "Konserven im Glas", "Fertiggerichte", "schnittfeste Wurstwaren"],
    href: "/kategorien/suppen-konserven",
    linkLabel: "Suppen & Konserven ansehen",
    guideHref: "/rezepte-und-wissen/feinkost-vorrat-anlegen",
    guideLabel: "Vorrat richtig planen"
  }
];

const mistakes = [
  "Zu viele ähnliche Produkte kaufen: lieber wenige Bausteine mit klarer Rolle wählen.",
  "Vorrat und Gästeplatte vermischen: haltbare Produkte helfen, ersetzen aber nicht jede frische Ergänzung.",
  "Mengen nur nach Artikelzahl planen: wichtiger sind Portionierbarkeit, Anlass und weitere Speisen.",
  "Feuchte Antipasti direkt auf Brot legen: besser getrennt servieren, damit Platten sauber bleiben."
];

const choiceRules = [
  {
    question: "Soll es ohne Vorbereitung funktionieren?",
    answer:
      "Dann zuerst Suppen, Konserven und Fertiggerichte wählen; Antipasti erst für Platten oder Gäste einplanen."
  },
  {
    question: "Soll eine Platte hochwertig wirken?",
    answer:
      "Dann Antipasti, Käse und Schinken kombinieren und nur eine kräftige Wurstsorte ergänzen."
  },
  {
    question: "Soll es satt machen?",
    answer:
      "Dann Salami, Dauerwurst oder Hausmacher Wurst als Basis nehmen und Käse dazustellen."
  }
];

export function HomeDecisionGuide() {
  return (
    <section className="border-b border-[#8ba631]/70 bg-gourmet-black px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gourmet-copper">
              Schneller entscheiden
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Welche Feinkost passt zu Ihrer Suche?
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              Beginnen Sie nicht mit der längsten Produktliste, sondern mit dem
              Anlass und der Suchintention. Dann wird schneller klar, ob zuerst
              Salami, Antipasti, Hausmacher Wurst oder Fertiggerichte relevant
              sind und welche Produkte nur sinnvoll ergänzen.
            </p>
          </div>

          <div className="grid gap-4">
            {decisionPaths.map((path) => (
              <article
                key={path.situation}
                className="wog-surface p-6"
              >
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {path.situation}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                  {path.recommendation}
                </p>
                <Link
                  href={path.href}
                  className="wog-text-link mt-5"
                >
                  {path.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-gourmet-copper">
                Konkrete Einstiege
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
                Drei Suchwege für Feinkost online
              </h2>
            </div>
            <Link
              href="/rezepte-und-wissen"
              className="wog-btn wog-btn-secondary w-fit"
            >
              Ratgeber lesen
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {examples.map((example) => (
              <article
                key={example.title}
                className="wog-surface flex h-full flex-col p-6"
              >
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {example.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                  {example.description}
                </p>
                <p className="mt-4 rounded-[10px] border border-white/10 bg-gourmet-black/28 px-4 py-3 text-sm leading-7 text-gourmet-muted">
                  {example.amount}
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-gourmet-bone">
                  {example.items.map((item) => (
                    <li key={item} className="rounded-[10px] bg-gourmet-black/30 px-4 py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                  <Link
                    href={example.href}
                    className="wog-text-link"
                  >
                    {example.linkLabel}
                  </Link>
                  <Link
                    href={example.guideHref}
                    className="wog-text-link text-gourmet-bone"
                  >
                    {example.guideLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="wog-surface-soft p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase text-gourmet-copper">
            Typische Fehler vermeiden
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Was den Einkauf unnötig kompliziert macht
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {mistakes.map((mistake) => (
              <p
                key={mistake}
                className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-4 py-3 text-sm leading-7 text-gourmet-muted"
              >
                {mistake}
              </p>
            ))}
          </div>
        </div>

        <div className="wog-surface grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.34fr_0.66fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Kaufentscheidung
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
              Welche Auswahl passt zuerst?
            </h2>
          </div>
          <div className="grid gap-3">
            {choiceRules.map((rule) => (
              <div
                key={rule.question}
                className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-4 py-3"
              >
                <h3 className="text-sm font-semibold text-gourmet-paper">
                  {rule.question}
                </h3>
                <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                  {rule.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="wog-surface-soft p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase text-gourmet-copper">
            FAQ und Suchhilfe
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Häufige Fragen vor dem Feinkost-Einkauf
          </h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <article className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-5 py-4">
              <h3 className="text-base font-semibold text-gourmet-paper">
                Welche Feinkost eignet sich für Gäste?
              </h3>
              <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                Für Gäste sind Produkte sinnvoll, die sich vorbereiten,
                portionieren und gemeinsam servieren lassen: Antipasti, Käse,
                Schinken, Pasteten und ausgewählte Wurstwaren.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/fuer-gaeste-und-buffet" className="wog-text-link">
                  Feinkost für Gäste ansehen
                </Link>
                <Link href="/kategorien/antipasti" className="wog-text-link">
                  Antipasti für Platte und Buffet
                </Link>
              </div>
            </article>

            <article className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-5 py-4">
              <h3 className="text-base font-semibold text-gourmet-paper">
                Was gehört auf eine Antipasti Platte?
              </h3>
              <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                Eine gute Antipasti Platte kombiniert wenige klare Bausteine:
                Antipasti, Brot, Käse, Salami oder Schinken. Für konkrete
                Mengen und Kombinationen hilft ein eigener Ratgeber.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/rezepte-und-wissen/antipasti-platte" className="wog-text-link">
                  Antipasti Platte planen
                </Link>
                <Link href="/kategorien/antipasti" className="wog-text-link">
                  Antipasti online kaufen
                </Link>
              </div>
            </article>

            <article className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-5 py-4">
              <h3 className="text-base font-semibold text-gourmet-paper">
                Wo finde ich Hausmacher Wurst und Hausmacher Leberwurst?
              </h3>
              <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                In der Kategorie Hausmacher Wurst finden Sie rustikale
                Klassiker wie Leberwurst und weitere traditionelle
                Wurstspezialitäten für Brotzeit, Buffet und herzhafte
                Mahlzeiten.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/kategorien/hausmacher-wurst" className="wog-text-link">
                  Hausmacher Wurst entdecken
                </Link>
                <Link href="/fuer-die-brotzeit" className="wog-text-link">
                  Brotzeit planen
                </Link>
              </div>
            </article>

            <article className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-5 py-4">
              <h3 className="text-base font-semibold text-gourmet-paper">
                Welche Salami passt zur Brotzeit?
              </h3>
              <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                Für die klassische Brotzeit eignen sich milde bis würzige
                Salami- und Dauerwurstsorten, die sich mit Käse, Brot und
                Antipasti gut kombinieren lassen.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/kategorien/salami-dauerwurst" className="wog-text-link">
                  Salami online kaufen
                </Link>
                <Link href="/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti" className="wog-text-link">
                  Brotzeit-Ideen lesen
                </Link>
              </div>
            </article>

            <article className="rounded-[10px] border border-white/10 bg-gourmet-black/28 px-5 py-4">
              <h3 className="text-base font-semibold text-gourmet-paper">
                Kann ich Fertiggerichte online bestellen?
              </h3>
              <p className="mt-2 text-sm leading-7 text-gourmet-muted">
                Ja. Fertiggerichte eignen sich für Vorrat, Büro, Vereine und
                Tage mit wenig Zeit. Entscheidend ist, dass sie zur geplanten
                Mahlzeit und zum Bedarf passen.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/kategorien/fertiggerichte" className="wog-text-link">
                  Fertiggerichte online bestellen
                </Link>
                <Link href="/rezepte-und-wissen/fertiggerichte-servieren" className="wog-text-link">
                  Fertiggerichte besser servieren
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
