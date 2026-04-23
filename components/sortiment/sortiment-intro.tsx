type SortimentIntroProps = {
  principles: {
    title: string;
    description: string;
  }[];
};

export function SortimentIntro({ principles }: SortimentIntroProps) {
  return (
    <section className="section-shell bg-gourmet-black px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Orientierung
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Das Sortiment nach Bedarf einordnen
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-gourmet-muted">
            Die Kategorien helfen dabei, Produkte nach Verwendung zu wählen:
            für den Alltag, für Gäste, für den Vorrat oder für größere Mengen.
          </p>
        </div>

        <div className="grid gap-4">
          {principles.map((principle, index) => (
            <article
              key={principle.title}
              className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-7 transition duration-300 hover:border-gourmet-copper/70"
            >
              <div className="flex gap-5">
                <span className="mt-1 text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-gourmet-paper">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                    {principle.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
