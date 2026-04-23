import {
  categoryPages,
  getCategoryPage,
  getRelatedCategoryPages,
  type CategoryPage,
  type CategoryProductExample
} from "@/lib/category-page-data";

export type ProductSeoFallbacks = {
  taste: string;
  usage: string;
  occasion: string;
  storage: string;
  serving: string;
};

export type ProductPage = CategoryProductExample &
  ProductSeoFallbacks & {
    slug: string;
    category: Pick<CategoryPage, "slug" | "name" | "imageSrc" | "shopHref">;
    intro: string;
    longDescription: string[];
    metaTitle: string;
    metaDescription: string;
  };

const categoryFallbacks: Record<string, ProductSeoFallbacks> = {
  antipasti: {
    taste: "mediterran, würzig und je nach Produkt mild bis pikant",
    usage: "für Vorspeisen, kalte Platten, Brotzeit und Beilagen",
    occasion: "für Gäste, Buffet, Tapas-Abend, Grillabend und Brotzeit",
    storage:
      "entsprechend der Angaben auf Etikett oder Produktseite lagern; geöffnete Ware zügig verbrauchen",
    serving:
      "gut abtropfen lassen, in kleinen Schalen oder Gruppen anrichten und mit Brot, Käse oder Salami kombinieren"
  },
  "salami-dauerwurst": {
    taste: "herzhaft, würzig und schnittfest",
    usage: "für Brotzeit, Vesper, kalte Platten, Snacks und Vorrat",
    occasion: "für Zuhause, Gäste, Vereinsabend, Buffet und größere Runden",
    storage:
      "kühl und entsprechend der Produktangaben lagern; angeschnittene Ware gut abdecken",
    serving:
      "in dünnen Scheiben oder kleinen Stücken servieren und mit Käse, Antipasti, Gurken oder Brot ergänzen"
  },
  "hausmacher-wurst": {
    taste: "deftig, bodenständig und klassisch herzhaft",
    usage: "für Brot, rustikale Platten, Brotzeit und herzhafte Küche",
    occasion: "für Familien, Vereine, rustikale Buffets und bewusste Vorratskäufe",
    storage:
      "nach Produktangabe lagern und nach dem Öffnen gut verschlossen sowie zeitnah verbrauchen",
    serving:
      "mit Bauernbrot, Senf, Gurken, Antipasti oder Käse als rustikale Brotzeit servieren"
  },
  "schinken-pasteten": {
    taste: "fein, herzhaft und je nach Artikel mild bis aromatisch",
    usage: "für kalte Platten, Vorspeisen, Brotzeit und besondere Anlässe",
    occasion: "für Gäste, Buffet, Feiertage, Vorspeisen und bewusst feinere Platten",
    storage:
      "kühl lagern und die konkreten Hinweise auf Produktseite oder Verpackung beachten",
    serving:
      "nicht eiskalt servieren, in kleinen Portionen anrichten und mit Brot, Käse oder Antipasti kombinieren"
  },
  "suppen-konserven": {
    taste: "praktisch, herzhaft und auf planbare Küche ausgerichtet",
    usage: "für schnelle warme Mahlzeiten, Vorrat, Küche und Ergänzungen",
    occasion: "für Alltag, Familienküche, Vorrat, Vereine und Tage mit wenig Zeit",
    storage:
      "trocken und entsprechend der Angaben auf Produktseite oder Verpackung lagern",
    serving:
      "als schnelle Mahlzeit erwärmen und mit Brot, Käse, Wurstwaren oder Antipasti ergänzen"
  },
  fertiggerichte: {
    taste: "herzhaft, vorbereitet und je nach Gericht klassisch bis kräftig",
    usage: "für warme Mahlzeiten, Vorrat, Büro, Vereine und schnelle Küche",
    occasion: "für Alltag, Grillabend, Vorrat, planbare Verpflegung und spontane Gäste",
    storage:
      "nach Herstellerangabe lagern; Zubereitung und Mindesthaltbarkeit auf der Produktseite beachten",
    serving:
      "schonend erwärmen und mit Brot, Kartoffeln, Salat, Antipasti oder Käse abrunden"
  },
  kaese: {
    taste: "mild bis würzig, je nach Käsespezialität",
    usage: "für Brotzeit, Käseplatte, Buffet, Snacks und kalte Küche",
    occasion: "für Gäste, Käseplatte, Abendbrot, Buffet und Feinkostplatten",
    storage:
      "kühl lagern und vor dem Servieren je nach Sorte etwas Temperatur annehmen lassen",
    serving:
      "in Scheiben, Würfeln oder Stücken anbieten und mit Antipasti, Salami, Schinken oder Brot kombinieren"
  },
  "grill-saison": {
    taste: "herzhaft, kräftig und gut kombinierbar",
    usage: "für Grillabend, Gartenfest, Buffet, Beilagen und schnelle Ergänzungen",
    occasion: "für Grillsaison, Gäste, Familienrunde, Vereinsabend und Buffet im Freien",
    storage:
      "entsprechend der jeweiligen Produktangaben lagern und rechtzeitig für den Anlass vorbereiten",
    serving:
      "mit Brot, Antipasti, Käse, Salami oder warmen Beilagen kombinieren und in kleinen Portionen nachlegen"
  },
  grossgebinde: {
    taste: "praktisch ausgewählt und auf regelmäßige Verwendung ausgelegt",
    usage: "für größere Mengen, planbare Verpflegung, Vorrat und wiederkehrende Küche",
    occasion: "für Vereine, Gastronomie, Familien, Veranstaltungen und größere Runden",
    storage:
      "Lagerplatz, Kühlung, Haltbarkeit und Verbrauch vor dem Kauf prüfen; Produktangaben beachten",
    serving:
      "bedarfsgerecht portionieren und für Ausgabe, Buffet, Küche oder Vorrat klar planen"
  }
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .replace(/&/g, "und")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductSlug(categorySlug: string, productName: string) {
  return `${categorySlug}-${slugify(productName)}`;
}

function createProductPage(
  product: CategoryProductExample,
  category: CategoryPage
): ProductPage {
  const fallback = categoryFallbacks[category.slug];
  const slug = getProductSlug(category.slug, product.name);
  const categoryName = category.name;

  return {
    ...product,
    ...fallback,
    slug,
    category: {
      slug: category.slug,
      name: category.name,
      imageSrc: category.imageSrc,
      shopHref: category.shopHref
    },
    intro: `${product.name} gehört zur Kategorie ${categoryName} und ist eine passende Wahl, wenn Sie Feinkost nicht nur nach Namen, sondern nach Verwendung, Anlass und Kombination auswählen möchten.`,
    longDescription: [
      `${product.name} ist innerhalb von ${categoryName} als Orientierung für Käufer angelegt, die vor dem Einkauf besser einschätzen möchten, wofür ein Produkt sinnvoll eingesetzt werden kann. Statt nur eine kurze Artikelzeile zu zeigen, beschreibt diese Seite Geschmack, Verwendung, Servieridee und passende Kategorien. So lässt sich leichter entscheiden, ob der Artikel zur Brotzeit, zum Buffet, zum Vorrat oder zu einem Abend mit Gästen passt.`,
      `Besonders wichtig ist die Kombination mit anderen Feinkost-Bausteinen. ${product.name} kann je nach Anlass mit Antipasti, Käse, Salami, Schinken, Suppen, Konserven oder Brot ergänzt werden. Die Auswahl von World of Gourmet ist darauf ausgerichtet, Produkte nicht isoliert zu betrachten, sondern ihren konkreten Einsatz am Tisch, in der Küche oder bei planbarer Verpflegung sichtbar zu machen.`,
      `Die verbindlichen Angaben zu Preis, Verfügbarkeit, Inhalt, Zutaten, Allergenen, Mindesthaltbarkeit und Lieferung stehen im angebundenen Onlineshop. Diese Produktseite dient der redaktionellen Einordnung und führt gezielt dorthin weiter, wo aktuelle Bestellinformationen gepflegt werden.`
    ],
    metaTitle: `${product.name} | ${categoryName} | World of Gourmet`,
    metaDescription: `${product.name} aus ${categoryName}: Geschmack, Verwendung, Servieridee, Lagerung und passende Feinkost-Kategorien vor dem Einkauf einordnen.`
  };
}

export const productPages: ProductPage[] = categoryPages.flatMap((category) =>
  category.products.map((product) => createProductPage(product, category))
);

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}

export function getRelatedProductLinks(product: ProductPage) {
  const category = getCategoryPage(product.category.slug);

  if (!category) {
    return [];
  }

  return getRelatedCategoryPages(category.slug).map((relatedCategory) => ({
    href: `/kategorien/${relatedCategory.slug}`,
    label: relatedCategory.name,
    description: relatedCategory.description
  }));
}
