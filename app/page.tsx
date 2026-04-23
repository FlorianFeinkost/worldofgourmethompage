import { CategoryGrid } from "@/components/category-grid";
import { FinalCta } from "@/components/final-cta";
import { HomeDecisionGuide } from "@/components/home-decision-guide";
import { HomeSeoIntro } from "@/components/home-seo-intro";
import { HeroSection } from "@/components/hero-section";
import { ProductTeasers } from "@/components/product-teasers";
import { TrustSection } from "@/components/trust-section";
import { UspBar } from "@/components/usp-bar";
import {
  categories,
  productTeasers,
  trustPoints,
  usps
} from "@/lib/homepage-data";
import {
  absoluteUrl,
  createFaqPageSchema,
  createSeoMetadata,
  siteUrl,
  staticPageSeo
} from "@/lib/seo";

export const metadata = createSeoMetadata(staticPageSeo.home);

const homepageFaqs = [
  {
    question: "Welche Feinkost kann ich online kaufen?",
    answer:
      "Auf World of Gourmet finden Sie unter anderem Salami, Antipasti, Hausmacher Wurst, Käse, Schinken, Pasteten, Suppen, Konserven und Fertiggerichte für Brotzeit, Buffet, Gäste und Vorrat."
  },
  {
    question: "Welche Feinkost eignet sich für Gäste?",
    answer:
      "Für Gäste eignen sich besonders Antipasti, Käse, Schinken, Pasteten, Salami und klar kombinierte Feinkostplatten, die sich gut vorbereiten und ruhig servieren lassen."
  },
  {
    question: "Was passt auf eine Antipasti Platte?",
    answer:
      "Für eine Antipasti Platte eignen sich Antipasti, Brot, Käse, Salami oder Schinken und wenige klar kombinierte Beilagen. Wichtig ist eine stimmige Auswahl statt zu vieler ähnlicher Produkte."
  },
  {
    question: "Wo finde ich Hausmacher Wurst und Hausmacher Leberwurst online?",
    answer:
      "Hausmacher Wurst und klassische Hausmacher-Spezialitäten wie Leberwurst finden Sie in der Kategorie Hausmacher Wurst, ergänzt durch Ratgeber für Brotzeit und rustikale Platten."
  },
  {
    question: "Kann ich Fertiggerichte online bestellen?",
    answer:
      "Ja. Auf World of Gourmet lassen sich Fertiggerichte online entdecken, wenn für Vorrat, Büro, Vereine oder schnelle warme Mahlzeiten eine verlässliche Auswahl gesucht wird."
  }
] as const;

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/#webpage"),
    name: "Feinkost online kaufen | World of Gourmet",
    description: staticPageSeo.home.description,
    url: siteUrl,
    inLanguage: "de-DE",
    mainEntity: {
      "@type": "ItemList",
      name: "World of Gourmet Feinkost-Kategorien",
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        description: category.description,
        url: absoluteUrl(category.href)
      }))
    },
    about: [
      { "@type": "Thing", name: "Feinkost online" },
      { "@type": "Thing", name: "Salami" },
      { "@type": "Thing", name: "Antipasti" },
      { "@type": "Thing", name: "Hausmacher Wurst" },
      { "@type": "Thing", name: "Fertiggerichte" }
    ],
    potentialAction: [
      {
        "@type": "ViewAction",
        name: "Feinkost online kaufen",
        target: absoluteUrl("/sortiment")
      },
      {
        "@type": "ViewAction",
        name: "Antipasti Platte planen",
        target: absoluteUrl("/rezepte-und-wissen/antipasti-platte")
      }
    ]
  };

  const faqSchema = createFaqPageSchema([...homepageFaqs]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([homeSchema, faqSchema]) }}
      />
      <HeroSection />
      <ProductTeasers products={productTeasers} />
      <HomeSeoIntro />
      <HomeDecisionGuide />
      <UspBar items={usps} />
      <CategoryGrid categories={categories} />
      <TrustSection points={trustPoints} />
      <FinalCta />
    </main>
  );
}
