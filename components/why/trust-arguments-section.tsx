import type { TrustArgument } from "@/lib/why-data";

type TrustArgumentsSectionProps = {
  arguments: TrustArgument[];
};

export function TrustArgumentsSection({ arguments: items }: TrustArgumentsSectionProps) {
  return (
    <section className="section-shell bg-gourmet-ink px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Vertrauen
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Woran sich unsere Auswahl messen lassen muss
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="group min-h-72 rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70 hover:shadow-quiet"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-gourmet-copper/70" />
              </div>
              <h3 className="mt-14 font-serif text-2xl leading-tight text-gourmet-paper">
                {item.title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
