import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  BrotzeitCategoryGrid,
  BrotzeitFaq,
  BrotzeitIntro,
  BrotzeitScenarios,
  BrotzeitSelection,
  BrotzeitTrust
} from "@/components/brotzeit/brotzeit-sections";
import { OccasionPlanningGuide } from "@/components/occasion-planning-guide";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { brotzeitPageContent } from "@/lib/brotzeit-data";
import {
  absoluteUrl,
  createBreadcrumbSchema,
  createFaqPageSchema,
  createSeoMetadata,
  siteUrl
} from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: brotzeitPageContent.seo.title,
  description: brotzeitPageContent.seo.description,
  canonical: brotzeitPageContent.canonical,
  type: "website",
  image: brotzeitPageContent.hero.imageSrc,
  imageAlt: brotzeitPageContent.hero.imageAlt
});

export default function BrotzeitPage() {
  const content = brotzeitPageContent;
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
      name: "Kategorieauswahl für die Brotzeit",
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
      <BrotzeitIntro intro={content.intro} highlights={content.highlights} />
      <OccasionPlanningGuide variant="brotzeit" />
      <BrotzeitCategoryGrid categories={content.categoryTeasers} />
      <BrotzeitScenarios scenarios={content.scenarios} />
      <BrotzeitSelection selection={content.selection} />
      <BrotzeitTrust trust={content.trust} />
      <BrotzeitFaq faqs={content.faqs} />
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
