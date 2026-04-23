import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { getImageAlt } from "@/lib/image-alt";
import type { SortimentCategory } from "@/lib/sortiment-data";

type SortimentCategoryModulesProps = {
  categories: SortimentCategory[];
};

function categoryId(name: string) {
  return name
    .toLowerCase()
    .replaceAll(" & ", "-und-")
    .replaceAll(" ", "-")
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss");
}

export function SortimentCategoryModules({
  categories
}: SortimentCategoryModulesProps) {
  return (
    <SectionShell id="sortimentwelten" tone="ink" withLine>
      <SectionHeading
        eyebrow="Kategorien"
        title="Produktbereiche mit klarer Verwendung"
        description="Jede Kategorie führt zu einer fachlich eingeordneten Auswahl im World of Gourmet Shop: übersichtlich, nachvollziehbar und direkt bestellbar."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {categories.map((category) => (
          <article
            key={category.name}
            id={categoryId(category.name)}
            className="group grid overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-black transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70 hover:shadow-premium md:grid-cols-[0.47fr_0.53fr]"
          >
            <div className="relative min-h-72 overflow-hidden">
                <ResponsiveImage
                  src={category.imageSrc}
                  alt={getImageAlt(category.imageSrc, `${category.name}: ${category.description}`)}
                  sizes="(min-width: 1024px) 24vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.66),rgba(36,36,36,0.06))]" />
            </div>
            <div className="flex min-h-72 flex-col justify-between p-7 sm:p-8">
              <div>
                <p className="mb-5 inline-flex rounded-[8px] border border-[#8ba631]/75 bg-gourmet-paper/5 px-3 py-1 text-xs uppercase text-gourmet-bone">
                  {category.kicker}
                </p>
                <h2 className="text-balance font-serif text-3xl leading-tight text-gourmet-paper">
                  {category.name}
                </h2>
                <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                  {category.description}
                </p>
              </div>
              <Link
                href={category.href}
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper transition duration-300 group-hover:border-[#8ba631] group-hover:text-gourmet-paper"
              >
                {category.cta}
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
