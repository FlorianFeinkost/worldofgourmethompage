import { ResponsiveImage } from "@/components/responsive-image";

type RoleSectionProps = {
  points: string[];
};

export function RoleSection({ points }: RoleSectionProps) {
  return (
    <section className="section-shell bg-gourmet-black px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
        <div className="relative min-h-[30rem] overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-ink">
          <ResponsiveImage
            src="/images/anwendungsbereiche/vorrat.jpeg"
            alt="Feinkost-Vorrat mit Konserven, Fertiggerichten und haltbaren Spezialitäten"
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.84),rgba(36,36,36,0.26))]" />
          <div className="relative flex h-full flex-col justify-end p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Unsere Rolle
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Auswahlinstanz statt beliebiger Online-Shop
            </h2>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-[8px] border border-gourmet-line bg-gourmet-charcoal p-7 sm:p-10">
          <p className="max-w-2xl text-lg leading-8 text-gourmet-bone">
            World of Gourmet versteht sich als Schaufenster einer fachlich
            begründeten Auswahl. Nicht jedes mögliche Produkt gehört in den
            Shop, sondern nur Ware, die zu Brotzeit, Vorrat, Buffet, Küche und
            größeren Runden nachvollziehbar passt.
          </p>
          <div className="mt-10 grid gap-4">
            {points.map((point, index) => (
              <div key={point} className="flex gap-5 border-t border-[#8ba631]/45 pt-5">
                <span className="text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <p className="text-sm leading-7 text-gourmet-muted">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
