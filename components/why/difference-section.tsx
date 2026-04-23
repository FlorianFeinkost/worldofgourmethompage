import type { DifferencePoint } from "@/lib/why-data";

type DifferenceSectionProps = {
  points: DifferencePoint[];
};

export function DifferenceSection({ points }: DifferenceSectionProps) {
  return (
    <section className="border-y border-[#8ba631]/70 bg-gourmet-charcoal px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Haltung
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Was World of Gourmet bewusst anders macht
          </h2>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-[8px] border border-gourmet-line lg:grid-cols-2">
          <div className="bg-gourmet-black p-7 sm:p-10">
            <p className="mb-8 text-xs font-semibold uppercase text-gourmet-muted">
              Statt
            </p>
            <div className="grid gap-4">
              {points.map((point) => (
                <div key={point.not} className="border-t border-[#8ba631]/45 pt-5">
                  <p className="font-serif text-2xl text-gourmet-muted">
                    {point.not}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#8ba631]/70 bg-gourmet-ink p-7 sm:p-10 lg:border-l lg:border-t-0">
            <p className="mb-8 text-xs font-semibold uppercase text-gourmet-copper">
              Besser
            </p>
            <div className="grid gap-4">
              {points.map((point) => (
                <div key={point.instead} className="border-t border-[#8ba631]/55 pt-5">
                  <p className="font-serif text-2xl text-gourmet-paper">
                    {point.instead}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
