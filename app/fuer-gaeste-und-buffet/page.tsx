import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  GuestsBuffetCategoryGrid,
  GuestsBuffetFaq,
  GuestsBuffetIntro,
  GuestsBuffetPlanning,
  GuestsBuffetSelection,
  GuestsBuffetScenarios,
  GuestsBuffetTrust
} from "@/components/guests-buffet/guests-buffet-sections";
import { OccasionPlanningGuide } from "@/components/occasion-planning-guide";
import { PageHero } from "@/components/ui/page-hero";
import { CtaSection } from "@/components/ui/cta-section";
import { guestsBuffetPageContent } from "@/lib/guests-buffet-data";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createFaqPageSchema,
  createSeoMetadata,
  siteUrl
} from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: guestsBuffetPageContent.seo.title,
  description: guestsBuffetPageContent.seo.description,
  canonical: guestsBuffetPageContent.canonical,
  type: "website",
  image: guestsBuffetPageContent.hero.imageSrc,
  imageAlt: guestsBuffetPageContent.hero.imageAlt
});

export default function GuestsBuffetPage() {
  const content = guestsBuffetPageContent;
  const breadcrumbs = [
    { name: "Startseite", href: "/" },
    { name: content.breadcrumbLabel, href: content.canonical }
  ];
  const breadcrumbSchema = createBreadcrumbSchema(breadcrumbs);
  const faqSchema = createFaqPageSchema(content.faqs);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seo.title.replace(" | World of Gourmet", ""),
    description: content.seo.description,
    url: absoluteUrl(content.canonical),
    inLanguage: "de-DE",
    isPartOf: {
      "@id": `${siteUrl}/#website`
    },
    about: {
      "@type": "Thing",
      name: content.seo.focusKeyword
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(content.hero.imageSrc),
      caption: content.hero.imageAlt
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Platzhalter: Kategorieauswahl für Gäste und Buffet",
      itemListElement: content.categoryTeasers.map((category, index) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Breadcrumbs items={breadcrumbs} />
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.subline}
        mediaLabel={content.hero.imageAlt}
        imageSrc={content.hero.imageSrc}
        minHeight="compact"
        primaryCta={content.hero.primaryCta}
        secondaryCta={content.hero.secondaryCta}
      />
      <GuestsBuffetIntro intro={content.intro} highlights={content.highlights} />
      <OccasionPlanningGuide variant="guests" />
      <GuestsBuffetSelection selection={content.selection} />
      <GuestsBuffetCategoryGrid categories={content.categoryTeasers} />
      <GuestsBuffetScenarios scenarios={content.scenarios} />
      <GuestsBuffetPlanning planning={content.planning} />
      <GuestsBuffetTrust trust={content.trust} />
      <GuestsBuffetFaq faqs={content.faqs} />
      <CtaSection
        eyebrow={content.closingCta.eyebrow}
        title={content.closingCta.title}
        text={content.closingCta.text}
        href={content.closingCta.href}
        buttonLabel={content.closingCta.buttonLabel}
        asideTitle={content.closingCta.asideTitle}
        asideText={content.closingCta.asideText}
      />
    </main>
  );
}
