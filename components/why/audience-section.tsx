import { ResponsiveImage } from "@/components/responsive-image";
import type { Audience } from "@/lib/why-data";

type AudienceSectionProps = {
  audiences: Audience[];
};

export function AudienceSection({ audiences }: AudienceSectionProps) {
  return (
    <section className="bg-gourmet-black px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-stretch">
        <div className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-7 sm:p-10">
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Für wen?
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Für Kunden, die bewusst Lebensmittel einkaufen
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.title} className="border-t border-[#8ba631]/45 pt-6">
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {audience.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {audience.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative min-h-[32rem] overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-charcoal">
          <ResponsiveImage
            src="/images/anwendungsbereiche/buffet.jpeg"
            alt="Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot"
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.82),rgba(36,36,36,0.18))]" />
          <p className="absolute bottom-8 left-8 right-8 font-serif text-3xl leading-tight text-gourmet-paper">
            Gute Auswahl muss nicht laut sein. Sie muss nachvollziehbar sein.
          </p>
        </div>
      </div>
    </section>
  );
}
