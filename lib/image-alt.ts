const imageAlts: Record<string, string> = {
  "/images/hero/hero-bild-2.jpeg":
    "Feinkostauswahl mit Spezialitäten für Zuhause, Gäste und Vorrat",
  "/images/categories/3-gruende.jpeg":
    "Kuratiertes Feinkostsortiment von World of Gourmet mit Wurst, Käse und Vorratsprodukten",
  "/images/categories/antipasti.jpeg":
    "Mediterrane Antipasti mit eingelegtem Gemüse und Oliven für Vorspeise und Buffet",
  "/images/categories/Salami.jpeg":
    "Salami und Dauerwurst als herzhafte Feinkost für Brotzeit und kalte Platten",
  "/images/categories/grill-saison.jpeg":
    "Feinkostauswahl für Grillabend, Gartenfest und Buffet",
  "/images/categories/hausmacher.jpeg":
    "Hausmacher Wurst für rustikale Brotzeit und deftige Feinkostplatten",
  "/images/categories/schinken.jpeg":
    "Schinken und Pasteten für kalte Platten, Vorspeisen und Gäste",
  "/images/categories/suppen-konserven.jpeg":
    "Suppen und Konserven als Vorrat für schnelle Küche und planbare Mahlzeiten",
  "/images/categories/Fertiggerichte.jpeg":
    "Fertiggerichte im Glas für schnelle warme Mahlzeiten und Vorrat",
  "/images/categories/käse.jpeg":
    "Käseauswahl für Käseplatte, Brotzeit, Buffet und Gäste",
  "/images/categories/Großgebinde.jpeg":
    "Großgebinde für Vereine, Gastronomie und größere Runden",
  "/images/categories/konserven-gläser.jpeg":
    "Konserven und Gläser für Vorrat und schnelle Feinkostküche",
  "/images/anwendungsbereiche/brotzeit.jpeg":
    "Brotzeit mit Salami, Käse, Antipasti und Brot",
  "/images/anwendungsbereiche/buffet.jpeg":
    "Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot",
  "/images/anwendungsbereiche/gastro-vereine.jpeg":
    "Feinkost in größeren Mengen für Vereine, Teams und Gastronomie",
  "/images/anwendungsbereiche/konserven-gläser-2.jpeg":
    "Vorratsprodukte in Gläsern und Konserven für planbare Küche",
  "/images/anwendungsbereiche/vorrat.jpeg":
    "Feinkost-Vorrat mit Konserven, Fertiggerichten und haltbaren Spezialitäten"
};

export function getImageAlt(src: string, fallback: string) {
  return imageAlts[src] ?? fallback;
}
