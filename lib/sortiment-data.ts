export type SortimentCategory = {
  name: string;
  description: string;
  kicker: string;
  href: string;
  cta: string;
  imageSrc: string;
};

export type SortimentUseCase = {
  title: string;
  description: string;
  label: string;
};

export type SortimentGuideGroup = {
  title: string;
  items: string[];
};

export const sortimentPrinciples = [
  {
    title: "Nach Bedarf auswählen",
    description:
      "Die wichtigsten Produktbereiche sind so gegliedert, dass Einkauf, Anlass und Vorrat klar voneinander unterscheidbar bleiben."
  },
  {
    title: "Professionell eingeordnet",
    description:
      "Im Mittelpunkt stehen Feinkost, Wurstwaren, Käse und praktische Gerichte, deren Einsatz für Zuhause, Gäste und Planung nachvollziehbar ist."
  },
  {
    title: "Direkter Produktweg",
    description:
      "Jede Kategorie führt in den Onlineshop. Dort können Sie Produkte ansehen, Preise prüfen und Ihre Auswahl bestellen."
  }
];

export const sortimentCategories: SortimentCategory[] = [
  {
    name: "Antipasti",
    kicker: "Mediterrane Auswahl",
    description:
      "Feine Begleiter für Vorspeisen, Tapas, Platten und Abende mit Gästen.",
    href: "/kategorien/antipasti",
    cta: "Antipasti kaufen",
    imageSrc: "/images/categories/antipasti.jpeg"
  },
  {
    name: "Salami & Dauerwurst",
    kicker: "Herzhaft und schnittfest",
    description:
      "Kräftige Spezialitäten für Brotzeit, Vesper, kalte Platten und den Vorrat.",
    href: "/kategorien/salami-dauerwurst",
    cta: "Salami entdecken",
    imageSrc: "/images/categories/Salami.jpeg"
  },
  {
    name: "Grill-Saison",
    kicker: "Für Rost und Runde",
    description:
      "Herzhafte Spezialitäten und passende Begleiter für Grillabende, Gartenfeste und gesellige Runden.",
    href: "/kategorien/grill-saison",
    cta: "Grill-Saison entdecken",
    imageSrc: "/images/categories/grill-saison.jpeg"
  },
  {
    name: "Hausmacher Wurst",
    kicker: "Deftige Klassiker",
    description:
      "Traditionelle Wurstwaren für Brot, Buffet, herzhafte Snacks und die Küche.",
    href: "/kategorien/hausmacher-wurst",
    cta: "Hausmacher Wurst online kaufen",
    imageSrc: "/images/categories/hausmacher.jpeg"
  },
  {
    name: "Schinken & Pasteten",
    kicker: "Feine Spezialitäten",
    description:
      "Ausgewählte Spezialitäten für kalte Platten, besondere Anlässe und eine bewusst feinere Auswahl.",
    href: "/kategorien/schinken-pasteten",
    cta: "Schinken und Pasteten entdecken",
    imageSrc: "/images/categories/schinken.jpeg"
  },
  {
    name: "Suppen & Konserven",
    kicker: "Schnell gut versorgt",
    description: "Praktische Vorratsprodukte für planbare Mahlzeiten und eine gut gefüllte Küche.",
    href: "/kategorien/suppen-konserven",
    cta: "Vorrat auffüllen",
    imageSrc: "/images/categories/suppen-konserven.jpeg"
  },
  {
    name: "Fertiggerichte",
    kicker: "Einfach genießen",
    description:
      "Fertige Gerichte für Situationen, in denen eine verlässliche warme Mahlzeit gebraucht wird.",
    href: "/kategorien/fertiggerichte",
    cta: "Fertiggerichte online kaufen",
    imageSrc: "/images/categories/Fertiggerichte.jpeg"
  },
  {
    name: "Käse",
    kicker: "Für Brotzeit und Platte",
    description:
      "Käsespezialitäten für Snacks, Gäste, Käseplatten und den täglichen Einkauf.",
    href: "/kategorien/kaese",
    cta: "Käse für Buffet und Brotzeit",
    imageSrc: "/images/categories/käse.jpeg"
  }
];

export const sortimentUseCases: SortimentUseCase[] = [
  {
    title: "Für die Brotzeit",
    label: "Alltag",
    description:
      "Herzhafte Klassiker und passende Ergänzungen für Zuhause, Pausen und einfache Mahlzeiten."
  },
  {
    title: "Für Gäste und Buffets",
    label: "Anlass",
    description:
      "Antipasti, Wurst, Käse, Schinken und Pasteten für Platten, Vorspeisen und festliche Tische."
  },
  {
    title: "Für Vorrat und schnelle Küche",
    label: "Planung",
    description:
      "Haltbare Produkte und Fertiggerichte, wenn Vorrat planbar ergänzt oder eine Mahlzeit zügig vorbereitet werden soll."
  },
  {
    title: "Für Gastronomie & Vereine",
    label: "Menge",
    description:
      "Praktische Artikel für wiederkehrende Verpflegung, Veranstaltungen und Teams."
  }
];

export const sortimentGuideGroups: SortimentGuideGroup[] = [
  {
    title: "Herzhafte Klassiker",
    items: ["Ungarische Salami", "Paprikasalami", "Hausmacher Wurst"]
  },
  {
    title: "Für Platten und Gäste",
    items: ["Antipasti", "Käse", "Schinken & Pasteten"]
  },
  {
    title: "Für Vorrat und schnelle Küche",
    items: ["Fertiggerichte", "Suppen & Konserven", "Antipasti"]
  }
];
