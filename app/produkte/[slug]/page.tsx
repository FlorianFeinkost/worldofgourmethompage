import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaLink } from "@/components/cta-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import {
  getProductPage,
  getRelatedProductLinks,
  productPages
} from "@/lib/product-page-data";
import {
  createBreadcrumbSchema,
  createProductPageMetadata,
  createProductSchema
} from "@/lib/seo";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map((product) => ({
    slug: product.slug
  }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductPage(params.slug);

  if (!product) {
    return {};
  }

  return createProductPageMetadata(product);
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProductPage(params.slug);

  if (!product) {
    notFound();
  }

  const relatedLinks = getRelatedProductLinks(product);
  const breadcrumbItems = [
    { name: "Startseite", href: "/" },
    { name: "Sortiment", href: "/sortiment" },
    { name: product.category.name, href: `/kategorien/${product.category.slug}` },
    { name: product.name, href: `/produkte/${product.slug}` }
  ];
  const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);
  const productSchema = createProductSchema(product);
  const detailItems = [
    { title: "Geschmack", text: product.taste },
    { title: "Verwendung", text: product.usage },
    { title: "Anlass", text: product.occasion },
    { title: "Lagerung", text: product.storage },
    { title: "Serviervorschlag", text: product.serving }
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        eyebrow={product.category.name}
        title={product.name}
        description={product.intro}
        mediaLabel={`${product.name} aus der Kategorie ${product.category.name}`}
        imageSrc={product.category.imageSrc}
        minHeight="compact"
        primaryCta={{
          href: product.href,
          label: "Im Onlineshop ansehen"
        }}
        secondaryCta={{
          href: `/kategorien/${product.category.slug}`,
          label: `${product.category.name} entdecken`
        }}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <SectionShell tone="ink" withLine>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <aside className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              Produkt einordnen
            </p>
            <div className="mt-6 grid gap-4">
              {detailItems.map((item) => (
                <div key={item.title} className="border-t border-[#8ba631]/45 pt-4">
                  <h2 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          <article>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Beschreibung
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              {product.name} sinnvoll auswählen
            </h2>
            <div className="mt-8 grid gap-6">
              {product.longDescription.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-4xl text-base leading-8 text-gourmet-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 rounded-[8px] border border-[#8ba631]/75 bg-gourmet-black p-6 sm:p-8">
              <h2 className="font-serif text-3xl leading-tight text-gourmet-paper">
                Aktuelle Produktdaten im Shop prüfen
              </h2>
              <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                Preise, Verfügbarkeit, Zutaten, Allergene, Nährwerte,
                Mindesthaltbarkeit und Lieferinformationen können sich ändern.
                Die verbindlichen Angaben finden Sie direkt im Onlineshop.
              </p>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                <CtaLink href={product.href}>Produkt im Shop ansehen</CtaLink>
                <CtaLink href={product.category.shopHref} variant="secondary">
                  Zur Shop-Kategorie
                </CtaLink>
              </div>
            </div>
          </article>
        </div>
      </SectionShell>

      <SectionShell tone="black" bordered>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Passt gut zu
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              Kombinieren statt einzeln denken
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              Viele Feinkostprodukte wirken am besten im Zusammenspiel mit
              passenden Kategorien. Diese Links helfen beim Planen von Platte,
              Brotzeit, Buffet oder Vorrat.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
              >
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {link.label}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {link.description}
                </p>
                <span className="mt-6 inline-flex border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper">
                  Kategorie ansehen
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="charcoal">
        <div className="overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-black">
          <div className="grid lg:grid-cols-[0.64fr_0.36fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Einkauf fortsetzen
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                {product.category.name} im Sortiment entdecken
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gourmet-muted">
                Wenn {product.name} zu Ihrem Anlass passt, lohnt sich auch der
                Blick auf die gesamte Kategorie und verwandte Feinkostbereiche.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <CtaLink href={`/kategorien/${product.category.slug}`}>
                  Kategorie-Ratgeber ansehen
                </CtaLink>
                <CtaLink href="/sortiment" variant="secondary">
                  Sortiment ansehen
                </CtaLink>
              </div>
            </div>
            <div className="border-t border-[#8ba631]/70 bg-gourmet-ink p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <p className="text-sm uppercase text-gourmet-copper">
                World of Gourmet
              </p>
              <p className="mt-8 font-serif text-3xl leading-tight text-gourmet-paper">
                Produktseiten erklären Verwendung und führen zur aktuellen
                Shop-Auswahl.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
