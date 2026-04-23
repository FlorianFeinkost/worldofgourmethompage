import type { UseCase } from "@/lib/homepage-data";

type UseCaseSectionProps = {
  items: UseCase[];
};

export function UseCaseSection({ items }: UseCaseSectionProps) {
  return (
    <section className="bg-gourmet-black px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Anwendungsbereiche
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Für planbare Küche, gute Vorräte und klare Anlässe
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-gourmet-muted">
              Die Auswahl soll nicht inspirieren um der Inspiration willen,
              sondern konkrete Verwendung erleichtern.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => (
              <div
                key={item.title}
                className="wog-surface wog-surface-interactive min-h-64 p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-[10px] border border-[#8ba631]/28 bg-gourmet-copper/10 px-3 py-1 text-xs uppercase text-gourmet-copper">
                    {item.badge}
                  </span>
                  <span className="font-serif text-3xl text-gourmet-paper/20">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-14 font-serif text-2xl leading-tight text-gourmet-paper">
                  {item.title}
                </p>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
