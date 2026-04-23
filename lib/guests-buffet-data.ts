export type GuestsBuffetLink = {
  href: string;
  label: string;
};

export type GuestsBuffetHero = {
  eyebrow: string;
  title: string;
  subline: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: GuestsBuffetLink;
  secondaryCta: GuestsBuffetLink;
};

export type GuestsBuffetHighlight = {
  title: string;
  description: string;
};

export type GuestsBuffetSelection = {
  eyebrow: string;
  title: string;
  intro: string;
  bullets: string[];
  conclusion: string;
};

export type GuestsBuffetCategoryTeaser = {
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  ctaLabel: string;
  bullets?: string[];
  links?: GuestsBuffetLink[];
};

export type GuestsBuffetScenario = {
  title: string;
  label: string;
  description: string;
  points: string[];
};

export type GuestsBuffetPlanningPoint = {
  title: string;
  description: string;
  bullets?: string[];
};

export type GuestsBuffetTrustPoint = {
  title: string;
  description: string;
};

export type GuestsBuffetFaq = {
  question: string;
  answer: string;
};

export type GuestsBuffetPageContent = {
  slug: string;
  canonical: string;
  seo: {
    title: string;
    description: string;
    focusKeyword: string;
  };
  breadcrumbLabel: string;
  hero: GuestsBuffetHero;
  intro: {
    eyebrow: string;
    title: string;
    text: string[];
  };
  highlights: GuestsBuffetHighlight[];
  selection: GuestsBuffetSelection;
  categoryTeasers: GuestsBuffetCategoryTeaser[];
  scenarios: {
    eyebrow: string;
    title: string;
    description: string;
    items: GuestsBuffetScenario[];
  };
  planning: {
    eyebrow: string;
    title: string;
    description: string;
    points: GuestsBuffetPlanningPoint[];
  };
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    points: GuestsBuffetTrustPoint[];
  };
  faqs: GuestsBuffetFaq[];
  closingCta: {
    eyebrow: string;
    title: string;
    text: string;
    href: string;
    buttonLabel: string;
    asideTitle: string;
    asideText: string;
  };
};

export const guestsBuffetPageContent: GuestsBuffetPageContent = {
  slug: "fuer-gaeste-und-buffet",
  canonical: "/fuer-gaeste-und-buffet",
  seo: {
    title: "Feinkost für Gäste & Buffet | World of Gourmet",
    description:
      "Feinkost für Gäste und Buffet planen: Antipasti, Käse, Salami, Schinken und Brot mit konkreten Mengen und Kombinationen auswählen.",
    focusKeyword: "feinkost für gäste und buffet"
  },
  breadcrumbLabel: "Für Gäste & Buffet",
  hero: {
    eyebrow: "Einkaufsanlass",
    title: "Feinkost für Gäste & Buffet - stilvoll genießen ohne großen Aufwand",
    subline:
      "Planen Sie kalte Platten und Buffets nach Personenzahl: Antipasti, Käse, Salami, Schinken und Brot sinnvoll kombinieren und in passenden Mengen einkaufen.",
    imageSrc: "/images/anwendungsbereiche/buffet.jpeg",
    imageAlt: "Feinkost-Auswahl für Gäste und Buffet",
    primaryCta: {
      href: "#kategorien",
      label: "Kategorien entdecken"
    },
    secondaryCta: {
      href: "#mengenhilfe",
      label: "Mengenhilfe ansehen"
    }
  },
  intro: {
    eyebrow: "Überblick",
    title: "Feinkost für Gäste unkompliziert planen",
    text: [
      "Ein gutes Buffet beginnt nicht mit möglichst vielen Produkten, sondern mit der Personenzahl. Für 4-6 Personen reichen wenige klare Bausteine; ab 8-12 Personen wird die Auswahl breiter, aber die Platten sollten weiterhin übersichtlich bleiben.",
      "Planen Sie zuerst Antipasti, Käse, Salami oder Schinken und Brot. Warme Speisen wie Suppen oder Fertiggerichte ergänzen nur dann, wenn das Buffet eine Mahlzeit ersetzen soll oder der Abend länger dauert."
    ]
  },
  highlights: [
    {
      title: "Nach Personenzahl planbar",
      description:
        "Kleine Runde, mittleres Buffet oder 15+ Personen: Die Auswahl wird nach Menge und Kategorie aufgebaut."
    },
    {
      title: "Klare Kategorien",
      description:
        "Antipasti, Käse, Salami, Schinken und Brot übernehmen jeweils eine eigene Rolle auf dem Buffet."
    },
    {
      title: "Besser nachlegen",
      description:
        "Kleine Platten wirken ruhiger und bleiben frischer als eine überladene Hauptplatte."
    }
  ],
  selection: {
    eyebrow: "Auswahl",
    title: "Welche Kategorien gehören auf ein Buffet?",
    intro:
      "Starten Sie mit vier Bausteinen: Antipasti für Frische, Käse für milden Ausgleich, Salami oder Schinken für Herzhaftigkeit und Brot als Grundlage.",
    bullets: [
      "mediterrane Antipasti wie eingelegtes Gemüse oder Oliven",
      "ausgewählte Käsesorten für unterschiedliche Geschmäcker",
      "Salami, Dauerwurst und luftgetrockneter Schinken",
      "herzhafte Spezialitäten und Pasteten",
      "fertige Gerichte und Suppen für warme Ergänzungen"
    ],
    conclusion:
      "Für 4-6 Personen reicht eine kompakte Auswahl. Für 8-12 Personen erhöhen Sie die Sortenzahl, nicht die Menge pro Platte."
  },
  categoryTeasers: [
    {
      name: "Antipasti",
      eyebrow: "Mediterraner Einstieg",
      title: "Antipasti für Buffet und Gäste",
      description:
        "Planen Sie Antipasti als leichte Komponente: 60-80 g pro Person, in Schalen angerichtet und getrennt von Brot oder Käse.",
      href: "/kategorien/antipasti",
      imageSrc: "/images/categories/antipasti.jpeg",
      ctaLabel: "Antipasti online kaufen",
      bullets: ["eingelegtes Gemüse", "Oliven und Tapas", "herzhafte Vorspeisen"],
      links: [{ href: "/kategorien/antipasti", label: "Antipasti online kaufen" }]
    },
    {
      name: "Käse",
      eyebrow: "Vielfalt für Platten",
      title: "Käse für Buffetplatten",
      description:
        "Käse gleicht würzige Antipasti und Wurst aus. Rechnen Sie 50-80 g pro Person und mischen Sie milde und kräftige Sorten.",
      href: "/kategorien/kaese",
      imageSrc: "/images/categories/käse.jpeg",
      ctaLabel: "Käse online kaufen",
      bullets: [
        "milde Käsesorten",
        "kräftige Varianten",
        "schnittfeste und cremige Käsesorten"
      ],
      links: [{ href: "/kategorien/kaese", label: "Käse online kaufen" }]
    },
    {
      name: "Salami & Dauerwurst",
      eyebrow: "Herzhafte Klassiker",
      title: "Salami, Dauerwurst und Schinken",
      description:
        "Für herzhafte Platten reichen 50-100 g pro Person. Besser sind wenige unterscheidbare Sorten als viele ähnlich gewürzte Scheiben.",
      href: "/kategorien/salami-dauerwurst",
      imageSrc: "/images/categories/Salami.jpeg",
      ctaLabel: "Salami & Dauerwurst",
      bullets: [
        "luftgetrocknete Salami",
        "würzige Dauerwurst",
        "feine Schinkenvarianten",
        "Pasteten und streichfähige Spezialitäten"
      ],
      links: [
        { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst" },
        { href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten" }
      ]
    },
    {
      name: "Schinken & Pasteten",
      eyebrow: "Feine Ergänzung",
      title: "Schinken & Pasteten entdecken",
      description:
        "Schinkenvarianten, Pasteten und streichfähige Spezialitäten ergänzen kalte Platten um feinere, herzhafte Komponenten.",
      href: "/kategorien/schinken-pasteten",
      imageSrc: "/images/categories/schinken.jpeg",
      ctaLabel: "Schinken & Pasteten ansehen",
      links: [{ href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten" }]
    },
    {
      name: "Fertiggerichte",
      eyebrow: "Warme Ergänzung",
      title: "Fertiggerichte & Suppen - warme Ergänzung ohne Aufwand",
      description:
        "Für ein vollständiges Angebot können warme Speisen eine sinnvolle Ergänzung sein - besonders bei größeren Runden oder längeren Abenden.",
      href: "/kategorien/fertiggerichte",
      imageSrc: "/images/categories/Fertiggerichte.jpeg",
      ctaLabel: "Fertiggerichte online kaufen",
      bullets: [
        "schnell servierbar",
        "ohne aufwendige Vorbereitung",
        "als warme Ergänzung zu kalter Feinkost"
      ],
      links: [
        { href: "/kategorien/fertiggerichte", label: "Fertiggerichte online kaufen" },
        { href: "/kategorien/suppen-konserven", label: "Suppen & Konserven entdecken" }
      ]
    },
    {
      name: "Suppen & Konserven",
      eyebrow: "Vorrat und Reserve",
      title: "Suppen & Konserven entdecken",
      description:
        "Suppen und Konserven eignen sich als praktische Ergänzung, wenn eine warme Komponente oder eine verlässliche Reserve gebraucht wird.",
      href: "/kategorien/suppen-konserven",
      imageSrc: "/images/categories/suppen-konserven.jpeg",
      ctaLabel: "Suppen & Konserven entdecken",
      links: [{ href: "/kategorien/suppen-konserven", label: "Suppen & Konserven entdecken" }]
    }
  ],
  scenarios: {
    eyebrow: "Buffet-Ideen",
    title: "Feinkost Buffet Ideen - einfach kombinieren",
    description:
      "Diese Beispiele helfen, die Auswahl nach Personenanzahl und Aufwand zu begrenzen.",
    items: [
      {
        title: "Für kleine Runden",
        label: "Klein",
        description:
          "Für 4-6 Personen reichen wenige Platten mit klarer Rolle.",
        points: ["3-4 Antipasti", "2 Käse", "2 Wurstsorten", "Brot"]
      },
      {
        title: "Für größere Feiern",
        label: "Feier",
        description:
          "Bei 8-12 Personen wird die Auswahl breiter, aber jede Kategorie bleibt begrenzt.",
        points: [
          "5-6 Antipasti",
          "3-4 Käse",
          "3-4 Wurstsorten",
          "Brot und Extras"
        ]
      },
      {
        title: "Für große Buffets",
        label: "15+",
        description:
          "Bei 15+ Personen sind Nachlegeportionen wichtiger als eine sehr volle Hauptplatte.",
        points: ["6-8 Antipasti", "4-5 Käse", "4-5 Wurstsorten", "Brot separat"]
      }
    ]
  },
  planning: {
    eyebrow: "Mengenhilfe",
    title: "Wie viel Feinkost pro Person einplanen?",
    description:
      "Rechnen Sie nach Kategorie statt nur nach Gesamtmenge. So vermeiden Sie zu viel Auswahl und unausgewogene Platten.",
    points: [
      {
        title: "Antipasti",
        description: "Planen Sie 60-80 g pro Person und servieren Sie feuchte Komponenten in Schalen."
      },
      {
        title: "Käse, Wurst und Brot",
        description:
          "Rechnen Sie 50-80 g Käse, 50-100 g Wurst oder Schinken und 150-250 g Brot pro Person.",
        bullets: ["Käse: 50-80 g", "Wurst: 50-100 g", "Brot: 150-250 g"]
      },
      {
        title: "Weniger ist oft besser",
        description:
          "Zu viele ähnliche Produkte wirken unübersichtlich. Lieber 3-4 Kategorien wählen und kleine Platten nachlegen."
      },
      {
        title: "Warme Ergänzungen",
        description:
          "Fertiggerichte oder Suppen nur einplanen, wenn das Buffet eine Mahlzeit ersetzen soll."
      }
    ]
  },
  trust: {
    eyebrow: "Qualität und Vertrauen",
    title: "Warum Feinkost von World of Gourmet?",
    description:
      "Die Auswahl wird nach Verwendung eingeordnet: Welche Kategorie trägt das Buffet, welche ergänzt nur und welche Menge ist sinnvoll?",
    points: [
      {
        title: "Sorgfältig ausgewähltes Sortiment",
        description:
          "Kategorien werden nach Einsatz erklärt: Antipasti, Käse, Wurst, Schinken, Brot und warme Ergänzungen."
      },
      {
        title: "Flexibel verwendbar",
        description:
          "Die Seite trennt kalte Platte, Buffet und warme Ergänzung, damit die Auswahl nicht beliebig wird."
      },
      {
        title: "Unkompliziert bestellbar",
        description:
          "Mengen, Beispiele und interne Links führen direkt zu passenden Kategorien und Ratgebern."
      }
    ]
  },
  faqs: [
    {
      question: "Welche Feinkost eignet sich besonders gut für Gäste?",
      answer:
        "Für Gäste funktionieren Antipasti, Käse, Salami oder Schinken und Brot. Für 4-6 Personen reichen 3-4 Antipasti, 2 Käse und 2 Wurstsorten."
    },
    {
      question: "Was kann ich für Gäste anbieten, ohne zu kochen?",
      answer:
        "Stellen Sie eine kalte Platte aus Antipasti, Käse, Salami oder Schinken und Brot zusammen. Warme Speisen sind nur nötig, wenn das Buffet eine volle Mahlzeit ersetzen soll."
    },
    {
      question: "Wie stelle ich ein einfaches Buffet zusammen?",
      answer:
        "Starten Sie mit Personenzahl, wählen Sie Antipasti, Käse, Wurst oder Schinken und Brot, berechnen Sie die Mengen und richten Sie lieber kleine Platten zum Nachlegen an."
    }
  ],
  closingCta: {
    eyebrow: "Jetzt planen",
    title: "Feinkost für Gäste bequem zusammenstellen",
    text:
      "Starten Sie mit Antipasti, Käse, Salami oder Schinken und Brot. Danach ergänzen Sie nur, was für Personenzahl und Dauer wirklich gebraucht wird.",
    href: "/sortiment",
    buttonLabel: "Sortiment ansehen",
    asideTitle: "World of Gourmet",
    asideText:
      "Buffetplanung nach Kategorien, Mengen und klaren Kombinationen."
  }
};
