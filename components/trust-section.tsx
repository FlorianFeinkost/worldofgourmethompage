import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import type { TrustPoint } from "@/lib/homepage-data";

type TrustSectionProps = {
  points: TrustPoint[];
};

export function TrustSection({ points }: TrustSectionProps) {
  return (
    <section
      id="warum"
      className="border-y border-[#8ba631]/70 bg-gourmet-charcoal px-5 py-28 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="wog-surface-strong relative overflow-hidden">
          <ResponsiveImage
            src="/images/categories/3-gruende.jpeg"
            alt="Kuratiertes Feinkostsortiment von World of Gourmet für Zuhause, Gäste und Vorrat"
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.86),rgba(36,36,36,0.48))]" />
          <div className="relative flex min-h-[32rem] flex-col justify-between p-8 sm:p-10">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Herkunft und Haltung
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                Wer hinter World of Gourmet steht
              </h2>
            </div>
            <p className="max-w-md text-base leading-8 text-gourmet-bone">
              World of Gourmet macht eine bewusst ausgewählte Produktlinie aus
              dem Fachhandels- und Großhandelsumfeld zugänglich. Die Auswahl
              entsteht aus Erfahrung mit Lebensmitteln, die im Alltag, bei
              Gästen und in planbarer Versorgung funktionieren müssen.
            </p>
          </div>
        </div>
        <div className="grid gap-4">
          {points.map((point, index) => (
            <div
              key={point.title}
              className="wog-surface-soft wog-surface-interactive p-7 sm:p-8"
            >
              <div className="flex gap-5">
                <span className="mt-1 text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-gourmet-paper">
                    {point.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-gourmet-muted">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <figure className="wog-surface p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Kundenstimme
            </p>
            <blockquote className="mt-5 font-serif text-2xl leading-tight text-gourmet-paper">
              "Ware ist noch sehr lange haltbar. Artikel wurden blitzschnell
              geliefert. Bin begeistert. Jederzeit wieder."
            </blockquote>
            <figcaption className="mt-6 flex flex-col gap-2 text-sm text-gourmet-muted sm:flex-row sm:items-center sm:justify-between">
              <span>Ralf S., Kundenfeedback aus dem Shop-Kontext</span>
              <span className="font-semibold text-gourmet-copper">
                5 von 5 Sternen
              </span>
            </figcaption>
            <p className="mt-4 text-xs leading-6 text-gourmet-muted">
              Einzelne Kundenstimme, kein aggregiertes Bewertungsversprechen.
              Weitere verbindliche Angaben stehen im Onlineshop.
            </p>
          </figure>

          <div className="wog-surface-soft p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Vertrauen und Einordnung
            </p>
            <h3 className="mt-4 font-serif text-2xl leading-tight text-gourmet-paper">
              Gedacht für bewusste Einkäufer, Gastgeber und Vorratsplaner
            </h3>
            <p className="mt-4 text-sm leading-7 text-gourmet-muted">
              Die Auswahl richtet sich an Menschen, die Feinkost für zuhause,
              für Gäste und Buffet oder für einen verlässlichen Vorrat suchen.
              Statt möglichst viele Artikel nebeneinanderzustellen, erklärt
              World of Gourmet, wofür Kategorien sinnvoll sind und wie sie sich
              kombinieren lassen.
            </p>
            <p className="mt-4 text-sm leading-7 text-gourmet-muted">
              Fragen zu Bestellung, Lieferung oder konkreten Produktangaben
              werden über den Kontaktbereich des Shops geklärt. So bleiben
              redaktionelle Einordnung und verbindlicher Service sauber
              getrennt.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/warum"
                className="wog-btn wog-btn-secondary"
              >
                Mehr über World of Gourmet
              </Link>
              <Link
                href="/faq"
                className="wog-btn wog-btn-secondary"
              >
                Häufige Fragen lesen
              </Link>
              <Link
                href="/faq/kontakt"
                className="wog-btn wog-btn-secondary"
              >
                Allgemeine Anfrage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
