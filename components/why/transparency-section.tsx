import Link from "next/link";
import type { SelectionStep, ServiceSignal } from "@/lib/why-data";

type TransparencySectionProps = {
  selectionSteps: SelectionStep[];
  serviceSignals: ServiceSignal[];
};

export function TransparencySection({
  selectionSteps,
  serviceSignals
}: TransparencySectionProps) {
  return (
    <section className="border-y border-[#8ba631]/70 bg-gourmet-black px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Transparenz
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Wie Auswahl, Einordnung und Service zusammenhängen
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              World of Gourmet trennt redaktionelle Orientierung und Einkauf
              klar: Hier wird erklärt, warum eine Kategorie sinnvoll ist. Die
              verbindlichen Bestell-, Preis- und Serviceinformationen stehen im
              Onlineshop.
            </p>
          </div>

          <div className="grid gap-5">
            <div className="grid gap-4 md:grid-cols-3">
              {selectionSteps.map((step, index) => (
                <article
                  key={step.title}
                  className="min-h-72 rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-6"
                >
                  <p className="text-xs font-semibold uppercase text-gourmet-copper">
                    0{index + 1}
                  </p>
                  <h3 className="mt-5 font-serif text-2xl leading-tight text-gourmet-paper">
                    {step.title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-[8px] border border-[#8ba631]/75 bg-gourmet-ink p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase text-gourmet-copper">
                Kontakt und Service
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {serviceSignals.map((signal) => (
                  <article key={signal.title}>
                    <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                      {signal.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                      {signal.description}
                    </p>
                    {signal.href && signal.linkLabel ? (
                      <Link
                        href={signal.href}
                        className="mt-5 inline-flex border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                      >
                        {signal.linkLabel}
                      </Link>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
