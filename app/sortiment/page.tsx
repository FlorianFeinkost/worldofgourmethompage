import { CtaSection } from "@/components/ui/cta-section";
import { SortimentCategoryModules } from "@/components/sortiment/sortiment-category-modules";
import { SortimentGuide } from "@/components/sortiment/sortiment-guide";
import { SortimentHero } from "@/components/sortiment/sortiment-hero";
import { SortimentIntro } from "@/components/sortiment/sortiment-intro";
import { SortimentUseCases } from "@/components/sortiment/sortiment-use-cases";
import {
  sortimentCategories,
  sortimentGuideGroups,
  sortimentPrinciples,
  sortimentUseCases
} from "@/lib/sortiment-data";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createSeoMetadata,
  siteUrl,
  staticPageSeo
} from "@/lib/seo";

const description = staticPageSeo.sortiment.description;

export const metadata = createSeoMetadata(staticPageSeo.sortiment);

export default function SortimentPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Startseite", href: "/" },
    { name: "Sortiment", href: "/sortiment" }
  ]);
  const sortimentSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Delikatessen Online Shop und Feinkost-Sortiment",
    description,
    url: absoluteUrl("/sortiment"),
    inLanguage: "de-DE",
    isPartOf: {
      "@id": `${siteUrl}/#website`
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sortimentCategories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        description: category.description,
        url: absoluteUrl(category.href)
      }))
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sortimentSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SortimentHero />
      <SortimentIntro principles={sortimentPrinciples} />
      <SortimentCategoryModules categories={sortimentCategories} />
      <SortimentUseCases useCases={sortimentUseCases} />
      <SortimentGuide groups={sortimentGuideGroups} />
      <CtaSection
        eyebrow="Jetzt einkaufen"
        title="Die passende Auswahl im Onlineshop ansehen"
        text="Alle Kategorien führen zu passenden Spezialitäten, Preisen und Bestellmöglichkeiten im World of Gourmet Shop."
        href="https://worldofgourmet.de"
        buttonLabel="Zum Onlineshop"
        asideText="Spezialitäten für Zuhause, Buffet, Vorrat, Vereine und Gastronomie."
      />
    </main>
  );
}
