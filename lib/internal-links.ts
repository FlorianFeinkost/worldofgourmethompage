const categoryAnchors: Record<string, string> = {
  antipasti: "Antipasti online kaufen",
  "salami-dauerwurst": "Salami & Dauerwurst für Brotzeit und Vorrat",
  "hausmacher-wurst": "Hausmacher Wurst für rustikale Platten",
  "schinken-pasteten": "Schinken und Pasteten entdecken",
  "suppen-konserven": "Suppen und Konserven für den Vorrat",
  fertiggerichte: "Fertiggerichte online kaufen",
  kaese: "Käse für Buffet und Brotzeit",
  "grill-saison": "Feinkost für Grillabend und Gartenfest",
  grossgebinde: "Großgebinde für Vereine und Gastronomie"
};

const occasionAnchors: Record<string, string> = {
  "fuer-die-brotzeit": "Feinkost für Zuhause und Brotzeit",
  "fuer-gaeste-und-buffet": "Feinkost für Gäste und Buffet",
  "fuer-den-vorrat": "Vorratsprodukte online kaufen",
  "fuer-vereine-und-gastronomie": "Feinkost für Vereine und Gastronomie",
  "besondere-spezialitaeten": "Besondere Feinkost-Spezialitäten entdecken"
};

const knowledgeAnchors: Record<string, string> = {
  "Wie plane ich eine Feinkostplatte?": "Feinkostplatte mit Antipasti planen",
  "Salami und Dauerwurst richtig einsetzen": "Salami und Dauerwurst richtig einsetzen",
  "Was gehört in einen guten Feinkost-Vorrat?": "Feinkost-Vorrat sinnvoll planen",
  "Grillsaison entspannt vorbereiten": "Feinkost für Grillabende vorbereiten",
  "Großgebinde clever nutzen": "Großgebinde für größere Mengen planen"
};

export function slugFromCategoryHref(href: string) {
  return href.split("/").filter(Boolean).at(-1) ?? "";
}

export function getCategoryAnchorLabel(slugOrHref: string) {
  const slug = slugOrHref.startsWith("/")
    ? slugFromCategoryHref(slugOrHref)
    : slugOrHref;

  return categoryAnchors[slug] ?? "Kategorie ansehen";
}

export function getOccasionAnchorLabel(id: string) {
  return occasionAnchors[id] ?? "Auswahl ansehen";
}

export function getKnowledgeAnchorLabel(title: string) {
  return knowledgeAnchors[title] ?? "Ratgeber lesen";
}
