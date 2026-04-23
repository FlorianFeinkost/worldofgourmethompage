import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { getImageAlt } from "@/lib/image-alt";
import type { Category } from "@/lib/homepage-data";
import { getCategoryAnchorLabel } from "@/lib/internal-links";

type CategoryGridProps = {
  categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section
      id="kategorien"
      className="section-shell bg-gourmet-black px-5 py-28 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Sortiment"
          title="Feinkost online kaufen: Salami, Antipasti, Hausmacher und mehr"
          description="Wählen Sie direkt die passende Kategorie: Antipasti, Salami, Hausmacher Wurst, Käse, Fertiggerichte, Suppen, Konserven und weitere Spezialitäten für Zuhause, Gäste, Buffet und Vorrat."
        />
        <div id="sortiment" className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <article
              key={category.name}
              className={`group wog-surface wog-surface-interactive relative min-h-[25rem] overflow-hidden rounded-[12px] bg-gourmet-ink ${
                index === 0 || index === 3 ? "xl:min-h-[31rem]" : ""
              }`}
            >
              <ResponsiveImage
                src={category.imageSrc}
                alt={getImageAlt(category.imageSrc, `${category.name}: ${category.description}`)}
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="wog-image-hover absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.86)_0%,rgba(36,36,36,0.54)_45%,rgba(36,36,36,0.16)_100%)]" />
              <div className="relative flex h-full min-h-[25rem] flex-col justify-end p-7 sm:p-9">
                <p className="mb-4 inline-flex w-fit rounded-[10px] border border-white/10 bg-gourmet-black/[0.28] px-3 py-1 text-xs uppercase text-gourmet-bone">
                  {category.kicker}
                </p>
                <h3 className="text-balance font-serif text-3xl leading-tight text-gourmet-paper">
                  {category.name}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-gourmet-bone">
                  {category.description}
                </p>
                <Link
                  href={category.href}
                  className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#8ba631]/75 pb-2 text-sm font-semibold text-gourmet-copper transition-[color,border-color] duration-200 ease-out group-hover:text-gourmet-paper"
                >
                  {getCategoryAnchorLabel(category.href)}
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
