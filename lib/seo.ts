import type { Metadata } from "next";
import type { CategoryPage, CategoryProductExample } from "@/lib/category-page-data";
import { getProductSlug, type ProductPage } from "@/lib/product-page-data";

export const siteUrl = "https://worldofgourmet.de";
const brandName = "World of Gourmet";

export type SeoMetadataConfig = {
  title: string;
  description: string;
  canonical: string;
  type: "website" | "article";
  image?: string;
  imageAlt?: string;
};

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) {
    return path;
  }

  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

const categorySeo: Record<
  string,
  {
    title: string;
    description: string;
    imageAlt: string;
  }
> = {
  antipasti: {
    title: "Antipasti online kaufen – italienische Feinkost bestellen",
    description:
      "Antipasti online kaufen ✓ Für Vorspeise, Buffet & Gäste ✓ Jetzt italienische Feinkost entdecken und bestellen.",
    imageAlt: "Mediterrane Antipasti für Feinkostplatten und Gäste"
  },
  "salami-dauerwurst": {
    title: "Salami online kaufen – Dauerwurst für Brotzeit & Vorrat",
    description:
      "Salami & Dauerwurst online kaufen ✓ Für Brotzeit, Buffet & Vorrat ✓ Jetzt entdecken und bequem bestellen.",
    imageAlt: "Salami und Dauerwurst für Brotzeit, Buffet und Vorrat"
  },
  "hausmacher-wurst": {
    title: "Hausmacher Wurst online kaufen | World of Gourmet",
    description:
      "Hausmacher Wurst online kaufen für Brotzeit, rustikale Platten, Vereine und Küche. Deftige Klassiker mit klarer Verwendung im Shop entdecken.",
    imageAlt: "Hausmacher Wurst für Brotzeit und rustikale Feinkostplatten"
  },
  "schinken-pasteten": {
    title: "Schinken online kaufen – Pasteten & Feinkost für Brotzeit",
    description:
      "Schinken & Pasteten online kaufen ✓ Für Brotzeit, Buffet & Genuss ✓ Jetzt hochwertige Feinkost entdecken und bestellen.",
    imageAlt: "Schinken und Pasteten für kalte Platten und besondere Anlässe"
  },
  "suppen-konserven": {
    title: "Suppen & Konserven online kaufen | World of Gourmet",
    description:
      "Suppen und Konserven online kaufen für Vorrat, schnelle Küche und planbare Mahlzeiten. Praktische Feinkost für Alltag, Zuhause und Gäste entdecken.",
    imageAlt: "Suppen und Konserven als Vorrat für planbare Küche"
  },
  fertiggerichte: {
    title: "Fertiggerichte online kaufen für Vorrat | World of Gourmet",
    description:
      "Fertiggerichte online kaufen für schnelle warme Mahlzeiten, Vorrat, Büro, Vereine und Grillabende. Verlässlich vorbereitet und einfach ergänzt planen.",
    imageAlt: "Fertiggerichte für schnelle Küche, Vorrat und Gäste"
  },
  kaese: {
    title: "Käse online kaufen für Gäste & Buffet | World of Gourmet",
    description:
      "Käse online kaufen für Brotzeit, Käseplatte, Buffet und Gäste. Käsespezialitäten passend zu Antipasti, Salami und Schinken für Zuhause entdecken.",
    imageAlt: "Käseauswahl für Brotzeit, Käseplatte und Buffet"
  },
  "grill-saison": {
    title: "Grillabend planen mit Feinkost | World of Gourmet",
    description:
      "Grillabend planen mit Fleisch, Antipasti, Käse, Beilagen und Brot. Mengen pro Person, BBQ-Kombinationen und passende Shop-Einstiege nutzen.",
    imageAlt: "Feinkost und Spezialitäten für Grillabend, Gartenfest und Buffet"
  },
  grossgebinde: {
    title: "Großgebinde online kaufen für Vereine | World of Gourmet",
    description:
      "Großgebinde online kaufen für Gastronomie, Vereine, Familien und Vorrat. Praktische Mengen für planbare Verpflegung und größere Runden im Shop.",
    imageAlt: "Großgebinde für Gastronomie, Vereine, Familien und Vorrat"
  }
};

export function getCategorySeo(category: CategoryPage) {
  return (
    categorySeo[category.slug] ?? {
      title: `${category.name} online kaufen | World of Gourmet`,
      description: category.description,
      imageAlt: `${category.name} von World of Gourmet`
    }
  );
}

export const staticPageSeo = {
  home: {
    title: "Feinkost online kaufen: Salami, Antipasti, Hausmacher & Fertiggerichte | World of Gourmet",
    description:
      "Feinkost online kaufen bei World of Gourmet: Salami, Antipasti, Hausmacher Wurst, Fertiggerichte und Spezialitäten für Brotzeit, Buffet, Vorrat und Gäste gezielt entdecken.",
    canonical: "/",
    type: "website" as const,
    image: "/images/hero/hero-bild-2.jpeg"
  },
  sortiment: {
    title: "Delikatessen online kaufen im Shop | World of Gourmet",
    description:
      "Delikatessen online kaufen: Antipasti, Salami, Käse, Schinken, Fertiggerichte, Suppen, Konserven und Vorrat gezielt im Sortiment entdecken.",
    canonical: "/sortiment",
    type: "website" as const,
    image: "/images/anwendungsbereiche/buffet.jpeg"
  },
  recipesKnowledge: {
    title: "Feinkost-Wissen, Rezepte & Vorrat | World of Gourmet",
    description:
      "Feinkost-Wissen und Rezepte für Gäste, Buffet, Grillabend und Vorrat: Ideen mit Antipasti, Salami, Käse und Fertiggerichten sinnvoll planen.",
    canonical: "/rezepte-und-wissen",
    type: "article" as const,
    image: "/images/categories/grill-saison.jpeg"
  },
  why: {
    title: "Profi-Auswahl und Vertrauen bei World of Gourmet",
    description:
      "Warum World of Gourmet? Feinkost aus fachlicher Auswahl mit Großhandelsblick, verständlich erklärt für bewusste Käufer und Gäste.",
    canonical: "/warum",
    type: "article" as const,
    image: "/images/categories/3-gruende.jpeg"
  },
  faq: {
    title: "FAQ zu Feinkost online kaufen | World of Gourmet",
    description:
      "FAQ zu Feinkost online kaufen: Antworten zu Sortiment, Vorrat, Fertiggerichten, Kategorien, Verwendung und Einkauf bei World of Gourmet finden.",
    canonical: "/faq",
    type: "website" as const
  },
  legal: {
    title: "Rechtliches | World of Gourmet",
    description:
      "Rechtliche Informationen von World of Gourmet: Impressum, Datenschutz, AGB, Widerrufsrecht, Zahlung, Versand und weitere Shop-Hinweise.",
    canonical: "/rechtliches",
    type: "website" as const
  }
};

export function createSeoMetadata(config: SeoMetadataConfig): Metadata {
  return {
    title: {
      absolute: config.title
    },
    description: config.description,
    alternates: {
      canonical: config.canonical,
      languages: {
        "de-DE": config.canonical
      }
    },
    openGraph: {
      type: config.type,
      locale: "de_DE",
      url: config.canonical,
      siteName: brandName,
      title: config.title,
      description: config.description,
      ...(config.image
        ? {
            images: [
              {
                url: config.image,
                width: 1200,
                height: 630,
                alt: config.imageAlt ?? config.title
              }
            ]
          }
        : {})
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
      ...(config.image
        ? {
            images: [config.image]
          }
        : {})
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}

export function createCategoryMetadata(category: CategoryPage): Metadata {
  const seo = getCategorySeo(category);

  return createSeoMetadata({
    title: seo.title,
    description: seo.description,
    canonical: `/kategorien/${category.slug}`,
    type: "website",
    image: category.imageSrc,
    imageAlt: seo.imageAlt
  });
}

export function createProductMetadata({
  productName,
  categoryName,
  description,
  canonical,
  image
}: {
  productName: string;
  categoryName?: string;
  description: string;
  canonical: string;
  image?: string;
}) {
  const titleParts = [productName, categoryName, brandName].filter(Boolean);

  return createSeoMetadata({
    title: titleParts.join(" | "),
    description,
    canonical,
    type: "website",
    image
  });
}

export function createProductPageMetadata(product: ProductPage): Metadata {
  return createSeoMetadata({
    title: product.metaTitle,
    description: product.metaDescription,
    canonical: `/produkte/${product.slug}`,
    type: "website",
    image: product.category.imageSrc,
    imageAlt: `${product.name} aus der Kategorie ${product.category.name}`
  });
}

export function createProductSchema(product: ProductPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.metaDescription,
    category: product.category.name,
    image: absoluteUrl(product.category.imageSrc),
    url: absoluteUrl(`/produkte/${product.slug}`),
    brand: {
      "@type": "Brand",
      name: brandName
    },
    isRelatedTo: {
      "@type": "CollectionPage",
      name: product.category.name,
      url: absoluteUrl(`/kategorien/${product.category.slug}`)
    },
    potentialAction: {
      "@type": "ViewAction",
      target: product.href,
      name: `${product.name} im Onlineshop ansehen`
    }
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@id": `${siteUrl}/#organization`,
  "@type": "Organization",
  name: "World of Gourmet",
  url: siteUrl,
  logo: `${siteUrl}/images/brand/logo%20worldofgourmet2.png`,
  sameAs: ["https://www.instagram.com/worldofgourmet.de"]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@id": `${siteUrl}/#website`,
  "@type": "WebSite",
  name: "World of Gourmet",
  url: siteUrl,
  inLanguage: "de-DE",
  publisher: {
    "@id": `${siteUrl}/#organization`
  }
};

export function createBreadcrumbSchema(
  items: Array<{ name: string; href: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href)
    }))
  };
}

export function createFaqPageSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function createCategoryCollectionSchema(
  category: CategoryPage,
  products: CategoryProductExample[]
) {
  const seo = getCategorySeo(category);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo.title.replace(" | World of Gourmet", ""),
    description: seo.description,
    url: absoluteUrl(`/kategorien/${category.slug}`),
    inLanguage: "de-DE",
    isPartOf: {
      "@id": `${siteUrl}/#website`
    },
    about: {
      "@type": "Thing",
      name: category.name
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(category.imageSrc),
      caption: seo.imageAlt
    },
    mainEntity: {
      "@type": "ItemList",
      name: `${category.name} Beispielauswahl`,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/produkte/${getProductSlug(category.slug, product.name)}`),
        name: product.name,
        description: product.description
      }))
    },
    potentialAction: {
      "@type": "ViewAction",
      target: category.shopHref,
      name: `${category.name} im Onlineshop ansehen`
    }
  };
}

export function createArticleSchema({
  headline,
  description,
  url,
  image,
  keywords
}: {
  headline: string;
  description: string;
  url: string;
  image?: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(url),
    inLanguage: "de-DE",
    author: {
      "@id": `${siteUrl}/#organization`
    },
    publisher: {
      "@id": `${siteUrl}/#organization`
    },
    isPartOf: {
      "@id": `${siteUrl}/#website`
    },
    ...(image
      ? {
          image: absoluteUrl(image)
        }
      : {}),
    ...(keywords && keywords.length > 0
      ? {
          keywords: keywords.join(", ")
        }
      : {})
  };
}
