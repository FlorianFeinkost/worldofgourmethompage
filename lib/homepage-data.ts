export type Category = {
  name: string;
  description: string;
  kicker: string;
  href: string;
  imageSrc: string;
};

export type ProductTeaser = {
  title: string;
  description: string;
  meta: string;
  href: string;
  imageSrc: string;
  id: string;
};

export type TrustPoint = {
  title: string;
  description: string;
};

export type UseCase = {
  title: string;
  description: string;
  badge: string;
};

export const usps = [
  {
    title: "Was wir verkaufen",
    description: "Feinkost, Spezialitäten, Vorratsprodukte und Profi-Lebensmittel."
  },
  {
    title: "Für wen",
    description: "Für Zuhause, Gäste, Buffet, Vorrat und anspruchsvolle Einkäufer."
  },
  {
    title: "Unser Unterschied",
    description: "Ausgewählt mit professionellem Blick, nicht nach kurzfristigem Trend."
  },
  {
    title: "Ihr nächster Schritt",
    description: "Kategorie wählen, Verwendung verstehen und direkt online bestellen."
  }
];

export const categories: Category[] = [
  {
    name: "Antipasti",
    kicker: "Mediterrane Auswahl",
    description:
      "Oliven, Gemüse und feine Begleiter für Vorspeisen, Platten und gemütliche Abende.",
    href: "/kategorien/antipasti",
    imageSrc: "/images/categories/antipasti.jpeg"
  },
  {
    name: "Salami & Dauerwurst",
    kicker: "Herzhaft und schnittfest",
    description:
      "Kräftige Wurstspezialitäten für Brotzeit, Vesper, kalte Platten und den Vorrat.",
    href: "/kategorien/salami-dauerwurst",
    imageSrc: "/images/categories/Salami.jpeg"
  },
  {
    name: "Grill-Saison",
    kicker: "Für Rost und Runde",
    description:
      "Herzhafte Spezialitäten und passende Begleiter für Grillabende, Gartenfeste und gesellige Runden.",
    href: "/kategorien/grill-saison",
    imageSrc: "/images/categories/grill-saison.jpeg"
  },
  {
    name: "Hausmacher Wurst",
    kicker: "Deftige Klassiker",
    description:
      "Traditionelle Wurstwaren mit ehrlichem Geschmack für Brot, Buffet und Küche.",
    href: "/kategorien/hausmacher-wurst",
    imageSrc: "/images/categories/hausmacher.jpeg"
  },
  {
    name: "Schinken & Pasteten",
    kicker: "Feine Spezialitäten",
    description:
      "Ausgewählte Schinken- und Pastetenspezialitäten für kalte Platten und besondere Anlässe.",
    href: "/kategorien/schinken-pasteten",
    imageSrc: "/images/categories/schinken.jpeg"
  },
  {
    name: "Suppen & Konserven",
    kicker: "Schnell gut versorgt",
    description: "Praktische Vorratsprodukte für planbare Mahlzeiten und verlässliche Küche.",
    href: "/kategorien/suppen-konserven",
    imageSrc: "/images/categories/suppen-konserven.jpeg"
  },
  {
    name: "Fertiggerichte",
    kicker: "Einfach genießen",
    description:
      "Fertige Gerichte für Tage, an denen eine verlässliche warme Mahlzeit gebraucht wird.",
    href: "/kategorien/fertiggerichte",
    imageSrc: "/images/categories/Fertiggerichte.jpeg"
  },
  {
    name: "Käse",
    kicker: "Für Brotzeit und Platte",
    description:
      "Feine Käsespezialitäten für Platten, Snacks, Gäste und den täglichen Einkauf.",
    href: "/kategorien/kaese",
    imageSrc: "/images/categories/käse.jpeg"
  }
];

export const trustPoints: TrustPoint[] = [
  {
    title: "Profi-Blick statt beliebiger Shop-Auswahl",
    description:
      "World of Gourmet macht eine fachlich ausgewählte Produktlinie aus dem Lebensmittel-Fachhandelsumfeld für Endkunden zugänglich."
  },
  {
    title: "Produkte mit nachvollziehbarem Einsatzbereich",
    description:
      "Online zeigen wir keine beliebige Masse, sondern Produkte, die für Brotzeit, Buffet, Gäste, Vorrat oder größere Runden sinnvoll eingeordnet werden können."
  },
  {
    title: "Sachliche Hilfe vor dem Einkauf",
    description:
      "Die Inhalte erklären, wofür Kategorien passen, wie sie kombiniert werden können und wo verbindliche Shop-Informationen zu Bestellung und Service zu finden sind."
  }
];

export const productTeasers: ProductTeaser[] = [
  {
    title: "Für die Brotzeit",
    meta: "Alltag",
    description:
      "Wurstwaren, Käse, Antipasti und einfache Begleiter für gute Mahlzeiten zuhause, ohne lange Vorbereitung.",
    href: "/fuer-die-brotzeit",
    imageSrc: "/images/anwendungsbereiche/brotzeit.jpeg",
    id: "fuer-die-brotzeit"
  },
  {
    title: "Für Gäste & Buffet",
    meta: "Gastgeber",
    description:
      "Feinkost für Platten, Vorspeisen, Gartenabende und Buffets, bei denen die Auswahl verlässlich passen soll.",
    href: "/fuer-gaeste-und-buffet",
    imageSrc: "/images/anwendungsbereiche/buffet.jpeg",
    id: "fuer-gaeste-und-buffet"
  },
  {
    title: "Für den Vorrat",
    meta: "Planung",
    description:
      "Fertiggerichte, Suppen und Konserven für Tage, an denen eine Mahlzeit verlässlich verfügbar sein soll.",
    href: "/kategorien/fertiggerichte",
    imageSrc: "/images/anwendungsbereiche/vorrat.jpeg",
    id: "fuer-den-vorrat"
  },
  {
    title: "Für Vereine & Gastronomie",
    meta: "Menge",
    description:
      "Auswahl für Vereine, Teams, Veranstaltungen und Gastronomie, wenn Einkauf planbar und wiederholbar sein muss.",
    href: "/kategorien/grossgebinde",
    imageSrc: "/images/anwendungsbereiche/gastro-vereine.jpeg",
    id: "fuer-vereine-und-gastronomie"
  },
  {
    title: "Für besondere Spezialitäten",
    meta: "Auswahl",
    description:
      "Schinken, Pasteten, Käse und weitere Spezialitäten für Anlässe, bei denen die Auswahl bewusst feiner sein darf.",
    href: "/kategorien/schinken-pasteten",
    imageSrc: "/images/categories/schinken.jpeg",
    id: "besondere-spezialitaeten"
  }
];

export const useCases: UseCase[] = [
  {
    title: "Zuhause",
    badge: "Alltag",
    description: "Herzhafte Klassiker für einfache, gute Mahlzeiten."
  },
  {
    title: "Gäste & Buffet",
    badge: "Gastgeber",
    description: "Spezialitäten für Platten, Vorspeisen und Gäste."
  },
  {
    title: "Vorrat",
    badge: "Planen",
    description: "Praktische Produkte, wenn es schnell und verlässlich sein soll."
  },
  {
    title: "Anspruchsvolle Einkäufer",
    badge: "Profi-Blick",
    description: "Lebensmittel wie für Profis ausgewählt."
  }
];
