import Link from "next/link";

const categoryLinks = [
  { href: "/kategorien/antipasti", label: "Antipasti online kaufen" },
  { href: "/rezepte-und-wissen/antipasti-platte", label: "Antipasti Platte planen" },
  { href: "/kategorien/salami-dauerwurst", label: "Salami online kaufen" },
  { href: "/kategorien/hausmacher-wurst", label: "Hausmacher Wurst & Leberwurst" },
  { href: "/kategorien/fertiggerichte", label: "Fertiggerichte online bestellen" },
  { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste" },
  { href: "/sortiment", label: "Ganzes Feinkost-Sortiment" },
  { href: "/faq", label: "FAQ zum Einkauf" }
];

export function HomeSeoIntro() {
  return (
    <section className="border-b border-[#8ba631]/70 bg-gourmet-charcoal px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gourmet-copper">
            Orientierung für den Einkauf
          </p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Feinkost online kaufen, die zu Anlass, Geschmack und Vorrat passt
          </h2>
        </div>

        <div className="grid gap-6 text-base leading-8 text-gourmet-muted sm:text-lg">
          <p>
            Wer Feinkost online kaufen möchte, sucht meist keinen beliebigen
            Delikatessen-Shop, sondern eine Auswahl, die zum Anlass passt. Ob
            Salami für die Brotzeit, eine Antipasti Platte für Gäste,
            Hausmacher Wurst für rustikale Abende oder Fertiggerichte für den
            Vorrat: Entscheidend ist, dass die Auswahl schnell zum Bedarf führt.
            World of Gourmet verbindet deshalb einen Feinkost-Onlineshop mit
            klarer Einordnung nach Kategorie, Einsatz und Kombination.
          </p>
          <p>
            Im Mittelpunkt stehen Feinkostprodukte, die sich klar verwenden
            lassen: Antipasti, Salami, Hausmacher Wurst, Käse, Schinken,
            Pasteten, Suppen, Konserven und Fertiggerichte. So lässt sich
            Feinkost online nicht nur nach Geschmack, sondern auch nach
            Suchintention auswählen: für zuhause, für Gäste, für Buffet,
            für rustikale Platten oder für eine planbare warme Mahlzeit.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="wog-surface-soft rounded-[10px] px-4 py-3 text-sm leading-7 text-gourmet-bone/92">
              Für Brotzeit, Gäste, Buffet und Vorrat gibt es eigene
              Einkaufswege statt einer unübersichtlichen Gesamtliste.
            </div>
            <div className="wog-surface-soft rounded-[10px] px-4 py-3 text-sm leading-7 text-gourmet-bone/92">
              Kategorien und Ratgeber verbinden Suchbegriffe wie Salami,
              Antipasti Platte, Hausmacher Leberwurst und Fertiggerichte mit
              konkreten nächsten Schritten.
            </div>
          </div>

          <nav aria-label="Wichtige interne Links" className="pt-3">
            <ul className="flex flex-wrap gap-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="wog-btn wog-btn-secondary min-h-11 px-4 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
