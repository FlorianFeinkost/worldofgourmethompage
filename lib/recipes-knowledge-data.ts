export type Recipe = {
  title: string;
  description: string;
  time: string;
  serves: string;
  categoryHref: string;
  shopHref: string;
  ingredients: string[];
  steps: string[];
};

export type KnowledgeArticle = {
  title: string;
  description: string;
  href: string;
};

export type KnowledgeFaq = {
  question: string;
  answer: string;
};

export const recipes: Recipe[] = [
  {
    title: "Mediterrane Antipasti-Platte mit Salami und Käse",
    description:
      "Eine klar aufgebaute Feinkostplatte für Gäste, Brotzeit oder einen Abend mit mediterraner Ausrichtung.",
    time: "15 Minuten",
    serves: "4 Personen",
    categoryHref: "/kategorien/antipasti",
    shopHref: "https://worldofgourmet.de/Antipasti",
    ingredients: [
      "vorbereitete Antipasti-Auswahl",
      "Salami oder Dauerwurst",
      "Käse in Scheiben oder Würfeln",
      "Schinken oder Pastete",
      "Brot, Grissini oder Baguette"
    ],
    steps: [
      "Antipasti gut abtropfen lassen und auf einer großen Platte verteilen.",
      "Salami, Käse und Schinken in kleinen Gruppen anrichten.",
      "Mit Brot oder Grissini servieren und nach Geschmack mit Olivenöl ergänzen."
    ]
  },
  {
    title: "Herzhafte Brotzeit mit Hausmacher Wurst",
    description:
      "Eine bodenständige Brotzeit für Zuhause, Vereine oder Gäste, die mit wenigen passenden Komponenten auskommt.",
    time: "10 Minuten",
    serves: "2-4 Personen",
    categoryHref: "/kategorien/hausmacher-wurst",
    shopHref: "https://worldofgourmet.de/Hausmacher-Wurst",
    ingredients: [
      "Hausmacher Wurst",
      "Salami oder Dauerwurst",
      "Käse",
      "Saure Gurken oder Antipasti",
      "Bauernbrot und Senf"
    ],
    steps: [
      "Wurst und Käse in mundgerechte Stücke schneiden.",
      "Mit Brot, Senf und eingelegten Begleitern auf einem Brett anrichten.",
      "Für größere Runden die Mengen erhöhen und mit Großgebinden planen."
    ]
  },
  {
    title: "Schnelle Vorratsküche mit Fertiggericht und Gemüsebeilage",
    description:
      "Ein gut planbarer Teller für Tage mit wenig Zeit: warmes Gericht, feine Beilage und passende Ergänzungen aus dem Vorrat.",
    time: "15-20 Minuten",
    serves: "1-2 Personen",
    categoryHref: "/kategorien/fertiggerichte",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    ingredients: [
      "Fertiggericht nach Wahl",
      "Gemüsebeilage oder Konserven",
      "Käse als Topping oder Beilage",
      "Brot oder Salat"
    ],
    steps: [
      "Fertiggericht nach Packungshinweis erwärmen.",
      "Gemüsebeilage, Konserven oder Käse als Beilage vorbereiten.",
      "Alles zusammen anrichten und mit Brot oder Salat servieren."
    ]
  },
  {
    title: "Grillabend mit warmem Chili und knusprigem Brot",
    description:
      "Eine herzhafte Idee für die Grillsaison: Chili als warme Beilage zu Brot, Grillgemüse oder als planbare Ergänzung für Gäste.",
    time: "15 Minuten",
    serves: "2-3 Personen",
    categoryHref: "/kategorien/fertiggerichte",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    ingredients: [
      "Chili con Carne oder Fertiggericht nach Wahl",
      "Baguette, Fladenbrot oder geröstetes Bauernbrot",
      "Antipasti als frische Beilage",
      "Käse zum Überbacken oder Bestreuen",
      "Frische Kräuter nach Geschmack"
    ],
    steps: [
      "Fertiggericht langsam erwärmen und kurz ziehen lassen.",
      "Brot auf dem Grill oder in der Pfanne anrösten.",
      "Chili in kleinen Schalen servieren und mit Käse, Antipasti und Brot kombinieren."
    ]
  },
  {
    title: "Sommerliche Ofenkartoffeln mit Fertiggericht-Topping",
    description:
      "Als Grillbeilage oder warmer Hauptteller: vorgegarte Kartoffeln treffen auf ein warmes Fertiggericht und frische Begleiter.",
    time: "25 Minuten",
    serves: "2 Personen",
    categoryHref: "/kategorien/fertiggerichte",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    ingredients: [
      "Fertiggericht im Glas",
      "Große Kartoffeln oder Süßkartoffeln",
      "Käse oder Schmand",
      "Antipasti, Gurken oder Salat",
      "Pfeffer und Kräuter"
    ],
    steps: [
      "Kartoffeln garen, halbieren und leicht aufbrechen.",
      "Fertiggericht erwärmen und über die Kartoffeln geben.",
      "Mit Käse, Schmand oder Antipasti abrunden und sofort servieren."
    ]
  },
  {
    title: "Grillbuffet mit Rouladen-Sauce und Brotzeit-Begleitern",
    description:
      "Wenn beim Grillabend auch etwas Warmes auf den Tisch soll: ein deftiges Fertiggericht als Sauce oder kleiner Hauptgang neben kalten Spezialitäten.",
    time: "20 Minuten",
    serves: "3-4 Personen",
    categoryHref: "/kategorien/fertiggerichte",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    ingredients: [
      "Rinderroulade oder anderes herzhaftes Fertiggericht",
      "Brot, Spätzle, Kartoffeln oder Nudeln",
      "Schinken und Pasteten",
      "Salami oder Hausmacher Wurst",
      "Käse und Antipasti für die kalte Platte"
    ],
    steps: [
      "Fertiggericht schonend erwärmen und als warmen Mittelpunkt bereitstellen.",
      "Brot, Kartoffeln oder Nudeln als einfache Beilage vorbereiten.",
      "Mit kalter Platte ergänzen, damit Gäste warm und kalt kombinieren können."
    ]
  },
  {
    title: "Schnelle Grillpause mit Fertiggericht, Salat und Käse",
    description:
      "Für Tage, an denen der Grill läuft, aber nicht alles vom Rost kommen muss: ein warmes Fertiggericht, Salat und passende Feinkost-Begleiter.",
    time: "15-20 Minuten",
    serves: "1-2 Personen",
    categoryHref: "/kategorien/fertiggerichte",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    ingredients: [
      "Fertiggericht nach Wahl",
      "Blattsalat oder Krautsalat",
      "Käsewürfel",
      "Antipasti oder Konserven",
      "Brot, Cracker oder Baguette"
    ],
    steps: [
      "Fertiggericht nach Hinweis erwärmen.",
      "Salat und kalte Begleiter auf einem Teller anrichten.",
      "Warmes Gericht daneben servieren und mit Brot oder Crackern ergänzen."
    ]
  },
  {
    title: "Käse- und Schinkenplatte für Buffet oder Feier",
    description:
      "Eine klar strukturierte Platte für Gäste, Vereinsabende und kalte Buffets.",
    time: "20 Minuten",
    serves: "4-6 Personen",
    categoryHref: "/kategorien/schinken-pasteten",
    shopHref: "https://worldofgourmet.de/Schinken-Pasteten",
    ingredients: [
      "Käseauswahl",
      "Schinken und Pasteten",
      "Salami oder Dauerwurst",
      "Antipasti",
      "Brot, Cracker oder Baguette"
    ],
    steps: [
      "Käse und Schinken in unterschiedlichen Formen schneiden.",
      "Pasteten, Salami und Antipasti in getrennten Bereichen anrichten.",
      "Brot und Cracker separat bereitstellen, damit die Platte frisch bleibt."
    ]
  }
];

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    title: "Wie plane ich eine Feinkostplatte?",
    description:
      "Kombinieren Sie herzhafte Wurst, Käse, Antipasti und Brot. Für Gäste wirkt eine Platte besonders gut, wenn milde, würzige und mediterrane Komponenten zusammenkommen.",
    href: "/kategorien/antipasti"
  },
  {
    title: "Salami und Dauerwurst richtig einsetzen",
    description:
      "Salami eignet sich für Brotzeit, Vorrat und kalte Platten. Dauerwurst ist oft gut lagerfähig und deshalb praktisch für Haushalte, Vereine und Buffets.",
    href: "/kategorien/salami-dauerwurst"
  },
  {
    title: "Was gehört in einen guten Feinkost-Vorrat?",
    description:
      "Fertiggerichte, Suppen, Konserven, Antipasti und haltbare Wurstwaren helfen, wenn eine Mahlzeit gut planbar sein soll.",
    href: "/kategorien/suppen-konserven"
  },
  {
    title: "Grillsaison entspannt vorbereiten",
    description:
      "Fertiggerichte, Antipasti, Käse und haltbare Wurstwaren machen Grillabende planbarer: warmes Extra, kalte Platte und schnelle Beilage stehen ohne großen Aufwand bereit.",
    href: "/kategorien/grill-saison"
  },
  {
    title: "Großgebinde clever nutzen",
    description:
      "Großgebinde lohnen sich, wenn regelmäßig gekocht, bewirtet oder für mehrere Personen geplant wird. Wichtig sind Lagerplatz, Haltbarkeit und Verbrauch.",
    href: "/kategorien/grossgebinde"
  }
];

export const knowledgeFaqs: KnowledgeFaq[] = [
  {
    question: "Welche Produkte eignen sich für eine schnelle Feinkostplatte?",
    answer:
      "Sehr gut passen Antipasti, Salami, Schinken, Pasteten, Käse und Brot. Damit entsteht ohne viel Vorbereitung eine vielseitige Platte für Gäste oder Brotzeit."
  },
  {
    question: "Welche Feinkostprodukte sollte ich auf Vorrat haben?",
    answer:
      "Praktisch sind Suppen, Konserven, Fertiggerichte und schnittfeste Wurstwaren. Sie helfen bei spontanen Gästen und schnellen Mahlzeiten."
  },
  {
    question: "Wie helfen Fertiggerichte bei der Grillsaison?",
    answer:
      "Fertiggerichte können als warme Beilage, schneller Hauptgang oder Reserve für spontane Gäste dienen. Besonders praktisch sind sie zu Brot, Kartoffeln, Salat, Antipasti und Käse."
  },
  {
    question: "Wie verlinken die Rezepte mit dem Onlineshop?",
    answer:
      "Jedes Rezept verweist auf passende Kategorie-Seiten und zusätzlich direkt auf die passende Shop-Kategorie bei World of Gourmet."
  }
];
