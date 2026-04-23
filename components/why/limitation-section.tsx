type LimitationSectionProps = {
  points: {
    title: string;
    description: string;
  }[];
};

export function LimitationSection({ points }: LimitationSectionProps) {
  return (
    <section className="border-y border-[#8ba631]/70 bg-gourmet-charcoal px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Sortimentsprinzip
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Weniger Breite, mehr Begründung
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-gourmet-muted">
            Die Auswahl bleibt bewusst fokussiert. Entscheidend ist nicht, wie
            viele Produkte gleichzeitig online sind, sondern ob die Ware zur
            Rolle von World of Gourmet passt und für Kunden verständlich
            eingeordnet werden kann.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {points.map((point) => (
            <article
              key={point.title}
              className="min-h-72 rounded-[8px] border border-gourmet-line bg-gourmet-black/[0.46] p-7 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
            >
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                {point.title}
              </h3>
              <p className="mt-8 text-sm leading-7 text-gourmet-muted">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
