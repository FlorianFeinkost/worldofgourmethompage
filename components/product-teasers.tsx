import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { getImageAlt } from "@/lib/image-alt";
import type { ProductTeaser } from "@/lib/homepage-data";
import { getOccasionAnchorLabel } from "@/lib/internal-links";

type ProductTeasersProps = {
  products: ProductTeaser[];
};

export function ProductTeasers({ products }: ProductTeasersProps) {
  return (
    <section
      id="empfehlungen"
      className="section-shell bg-gourmet-ink px-5 py-28 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Einkaufsanlässe"
          title="Feinkost online nach Anlass und Suchintention auswählen"
          description="Starten Sie dort, wo Ihr Bedarf liegt: Feinkost für Zuhause, Antipasti für Gäste, rustikale Hausmacher-Auswahl, Fertiggerichte für den Vorrat oder planbare Mengen für größere Runden."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <article
              key={product.title}
              id={product.id}
              className="group wog-surface wog-surface-interactive flex h-full flex-col overflow-hidden rounded-[12px] bg-gourmet-black"
            >
              <div className="relative">
                <div className="relative h-64 overflow-hidden">
                  <ResponsiveImage
                    src={product.imageSrc}
                    alt={getImageAlt(product.imageSrc, `${product.title}: ${product.description}`)}
                    sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="wog-image-hover absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.68),rgba(36,36,36,0.05))]" />
                <p className="absolute left-5 top-5 rounded-[10px] border border-white/10 bg-gourmet-black/45 px-3 py-1 text-xs uppercase text-gourmet-bone">
                  {product.meta}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="min-h-16 font-serif text-2xl leading-tight text-gourmet-paper">
                  {product.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-gourmet-muted">
                  {product.description}
                </p>
                <Link
                  href={product.href}
                  className="mt-6 inline-flex w-full items-center justify-between rounded-[10px] border border-white/12 px-4 py-3 text-sm font-semibold text-gourmet-paper transition-[color,border-color,background-color] duration-200 ease-out group-hover:border-[#8ba631]/24 group-hover:bg-white/[0.02] group-hover:text-gourmet-copper"
                >
                  <span>{getOccasionAnchorLabel(product.id)}</span>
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
