export type CategoryProductExample = {
  name: string;
  description: string;
  href: string;
};

export type CategoryFaq = {
  question: string;
  answer: string;
};

export type CategoryPage = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  shopHref: string;
  introTitle: string;
  introText: string;
  products: CategoryProductExample[];
  faqs: CategoryFaq[];
};

export type CategoryGuide = {
  audienceTitle: string;
  audienceText: string;
  qualityTitle: string;
  qualityText: string;
  usageTitle: string;
  usageText: string;
};

export const categoryPages: CategoryPage[] = [
  {
    slug: "antipasti",
    name: "Antipasti",
    eyebrow: "Mediterrane Auswahl",
    title: "Antipasti online kaufen – Feinkost für Vorspeise, Buffet & Genuss",
    description:
      "Antipasti online kaufen: für Vorspeise, Gästeplatte, Buffet und mediterrane Feinkost gezielt passende Spezialitäten auswählen.",
    imageSrc: "/images/categories/antipasti.jpeg",
    shopHref: "https://worldofgourmet.de/Antipasti",
    introTitle: "Antipasti für Vorspeise, Gästeplatte und Buffet",
    introText:
      "Wer Antipasti online kaufen möchte, sucht nach vielseitiger Feinkost für besondere Momente. Ob als Vorspeise, für die Gästeplatte oder als Ergänzung zum Buffet - Antipasti sorgen für Abwechslung und mediterranen Genuss. Entdecken Sie herzhafte Spezialitäten, die sich gut kombinieren lassen und Brotzeit, Buffet oder kalte Platte sinnvoll ergänzen.",
    products: [
      {
        name: "Mediterranes Gemüse",
        description: "Milde bis würzige Gemüsekomponente für Vorspeise, Gästeplatte und Buffet. Gut geeignet, wenn eine Platte Farbe, Frische und mediterranen Charakter braucht.",
        href: "https://worldofgourmet.de/Antipasti"
      },
      {
        name: "Oliven und eingelegte Spezialitäten",
        description: "Herzhafte Ergänzung zu Brot, Käse, Salami oder Schinken. Sinnvoll, wenn eine Feinkostplatte mehr Würze und Abwechslung bekommen soll.",
        href: "https://worldofgourmet.de/Antipasti"
      }
    ],
    faqs: [
      {
        question: "Was sind Antipasti?",
        answer:
          "Antipasti sind Vorspeisen aus der mediterranen Küche, die oft kalt serviert werden und sich vielseitig mit Brot, Käse, Wurst oder Schinken kombinieren lassen."
      },
      {
        question: "Welche Antipasti eignen sich für Gäste?",
        answer:
          "Für Gäste eignet sich eine Mischung aus milden und würzigen Varianten. So entsteht Abwechslung, ohne dass die Platte zu einseitig wirkt."
      },
      {
        question: "Wie viel Antipasti brauche ich pro Person?",
        answer:
          "Für eine Vorspeise oder Platte können Sie etwa 100-150 g pro Person einplanen, abhängig davon, ob Brot, Käse, Salami oder Schinken dazukommen."
      },
      {
        question: "Was passt gut zu Antipasti?",
        answer:
          "Klassisch passen Brot, Käse, Salami, Dauerwurst, Schinken und Pasteten. Wichtig ist eine Mischung aus milden und würzigen Komponenten."
      },
      {
        question: "Kann man Antipasti kombinieren?",
        answer:
          "Ja. Gerade die Kombination verschiedener Sorten macht Antipasti für Gästeplatten, Vorspeisen und Buffets besonders praktisch."
      },
      {
        question: "Für welche Anlässe sind Antipasti geeignet?",
        answer:
          "Antipasti eignen sich für Vorspeisen, Gästeplatten, Buffets, Brotzeit oder als schneller Snack mit Brot und weiteren Feinkostprodukten."
      }
    ]
  },
  {
    slug: "salami-dauerwurst",
    name: "Salami & Dauerwurst",
    eyebrow: "Herzhaft und schnittfest",
    title: "Salami online kaufen – Dauerwurst für Brotzeit & Genuss",
    description:
      "Salami & Dauerwurst online kaufen: für Brotzeit, Buffet, Vorrat, Snack und Gästeplatte gezielt passende Wurstspezialitäten auswählen.",
    imageSrc: "/images/categories/Salami.jpeg",
    shopHref: "https://worldofgourmet.de/Salami_1",
    introTitle: "Salami & Dauerwurst für Brotzeit, Buffet und Vorrat",
    introText:
      "Wer Salami online kaufen möchte, sucht vor allem eines: Geschmack und eine Auswahl, die zur eigenen Brotzeit oder zum nächsten Anlass passt. In dieser Kategorie finden Sie Salami und Dauerwurst für den schnellen Snack, die klassische Brotzeit oder als herzhafter Bestandteil auf Ihrer Gästeplatte. Entdecken Sie würzige, milde und schnittfeste Spezialitäten für unterschiedliche Geschmäcker.",
    products: [
      {
        name: "Ungarische Salami",
        description: "Kräftige, schnittfeste Salami für Brotzeit, Gästeplatte und herzhafte Snacks. Sinnvoll, wenn Brot, Käse oder Antipasti mehr Würze brauchen.",
        href: "https://worldofgourmet.de/Salami_1"
      },
      {
        name: "Paprikasalami",
        description: "Würzige Salami für Brotzeit, Buffet und kalte Platten. Passt gut, wenn milde Komponenten wie Käse oder Brot bereits eingeplant sind.",
        href: "https://worldofgourmet.de/Salami_1"
      },
      {
        name: "Rohwurst-Spezialitäten",
        description: "Schnittfeste Wurstspezialitäten für Vorrat, Snack unterwegs und größere Runden. Geeignet, wenn Haltbarkeit und einfache Portionierung wichtig sind.",
        href: "https://worldofgourmet.de/Salami_1"
      }
    ],
    faqs: [
      {
        question: "Was ist der Unterschied zwischen Salami und Dauerwurst?",
        answer:
          "Salami ist eine spezielle Form der Dauerwurst mit typischer Würzung und Konsistenz. Dauerwurst umfasst mehrere haltbare Wurstsorten mit unterschiedlichen Eigenschaften."
      },
      {
        question: "Welche Salami eignet sich für eine Brotzeit?",
        answer:
          "Milde bis mittelwürzige Sorten sind ideal, da sie gut kombinierbar sind und nicht zu dominant im Geschmack wirken."
      },
      {
        question: "Wie viel Salami brauche ich pro Person?",
        answer:
          "Für eine Brotzeit oder Platte können Sie mit etwa 80-120 g pro Person rechnen, je nach Auswahl und Beilagen."
      },
      {
        question: "Was passt gut zu Salami?",
        answer:
          "Klassisch sind Brot, Käse, Antipasti und Senf. Auch frische oder eingelegte Beilagen sorgen für Abwechslung."
      },
      {
        question: "Welche Salami ist lange haltbar?",
        answer:
          "Dauerwurst und luftgetrocknete Varianten sind besonders haltbar und eignen sich gut für Vorrat. Maßgeblich bleiben die Angaben auf der Produktseite."
      },
      {
        question: "Wofür eignet sich Dauerwurst?",
        answer:
          "Dauerwurst eignet sich für unterwegs, als Snack oder für die Vorratshaltung. Sie ist flexibel einsetzbar, wenn schnell etwas Herzhaftes bereitstehen soll."
      }
    ]
  },
  {
    slug: "hausmacher-wurst",
    name: "Hausmacher Wurst",
    eyebrow: "Deftige Klassiker",
    title: "Hausmacher Wurst online kaufen für Brotzeit, Buffet und Küche",
    description:
      "Traditionelle Wurstwaren mit deftigem Geschmack: passend für Brot, Vesper, kalte Platten und herzhafte Mahlzeiten.",
    imageSrc: "/images/categories/hausmacher.jpeg",
    shopHref: "https://worldofgourmet.de/Hausmacher-Wurst",
    introTitle: "Traditioneller Geschmack für Zuhause",
    introText:
      "Hausmacher Wurst steht für kräftige, bodenständige Spezialitäten. Sie passt besonders gut zu Brotzeit, rustikalen Buffets und einfachen warmen Mahlzeiten.",
    products: [
      {
        name: "Leberwurst",
        description: "Ein klassischer Brotzeit-Favorit für frisches Brot und herzhafte Teller.",
        href: "https://worldofgourmet.de/Hausmacher-Wurst"
      },
      {
        name: "Blutwurst",
        description: "Deftig und traditionell, passend für rustikale Spezialitätenplatten.",
        href: "https://worldofgourmet.de/Hausmacher-Wurst"
      },
      {
        name: "Pressack und Streichwurst",
        description: "Bewährte Hausmacher-Spezialitäten für eine kräftige Auswahl.",
        href: "https://worldofgourmet.de/Hausmacher-Wurst"
      }
    ],
    faqs: [
      {
        question: "Was gehört zur Hausmacher Wurst?",
        answer:
          "Typische Beispiele sind Leberwurst, Blutwurst, Pressack und weitere traditionelle Wurstspezialitäten."
      },
      {
        question: "Wozu passt Hausmacher Wurst?",
        answer:
          "Hausmacher Wurst passt besonders gut zu Brot, Senf, Gurken, rustikalen Platten und herzhaften Mahlzeiten."
      },
      {
        question: "Ist Hausmacher Wurst für Buffets geeignet?",
        answer:
          "Ja, sie eignet sich gut für rustikale Buffets, Vereinsabende und Brotzeitplatten."
      }
    ]
  },
  {
    slug: "schinken-pasteten",
    name: "Schinken & Pasteten",
    eyebrow: "Feine Spezialitäten",
    title: "Schinken online kaufen – Pasteten & Feinkost für jeden Anlass",
    description:
      "Schinken & Pasteten online kaufen: für Brotzeit, Buffet, Gästeplatte und herzhafte Snacks gezielt passende Feinkost auswählen.",
    imageSrc: "/images/categories/schinken.jpeg",
    shopHref: "https://worldofgourmet.de/Schinken-Pasteten",
    introTitle: "Schinken & Pasteten für Brotzeit, Gästeplatte und Buffet",
    introText:
      "Wer Schinken online kaufen möchte, legt Wert auf Geschmack und eine Auswahl für verschiedene Anlässe. In dieser Kategorie finden Sie aromatische Schinkenvariationen sowie feine Pasteten - ideal für die klassische Brotzeit, die Gästeplatte oder als besondere Ergänzung zum Buffet. Entdecken Sie vielseitige Feinkost für herzhaften Genuss.",
    products: [
      {
        name: "Kochschinken",
        description: "Milder Schinken für Brotzeit, Snack und kalte Platten. Gut geeignet, wenn die Auswahl ausgewogen und nicht zu kräftig wirken soll.",
        href: "https://worldofgourmet.de/Schinken-Pasteten"
      },
      {
        name: "Rohschinken",
        description: "Aromatischer Schinken für Gästeplatte, Buffet und besondere Anlässe. Passt gut zu Brot, Käse, Antipasti und Pasteten.",
        href: "https://worldofgourmet.de/Schinken-Pasteten"
      },
      {
        name: "Pasteten",
        description: "Feine Ergänzung für Brotzeit, Buffet und Gäste. Pasteten bringen eine andere Konsistenz und mehr Abwechslung auf die Platte.",
        href: "https://worldofgourmet.de/Schinken-Pasteten"
      }
    ],
    faqs: [
      {
        question: "Welche Schinken eignen sich für eine Brotzeit?",
        answer:
          "Milde bis leicht würzige Varianten sind besonders gut geeignet, weil sie vielseitig kombinierbar sind und zu Brot, Käse oder Antipasti passen."
      },
      {
        question: "Was passt gut zu Schinken?",
        answer:
          "Klassische Beilagen sind Brot, Käse, Antipasti und Senf. Auch Pasteten ergänzen die Auswahl gut."
      },
      {
        question: "Wie viel Schinken brauche ich pro Person?",
        answer:
          "Für eine Platte können Sie mit etwa 80-120 g pro Person rechnen, je nach Kombination mit Käse, Brot, Antipasti oder Pasteten."
      },
      {
        question: "Wann sind Pasteten sinnvoll?",
        answer:
          "Pasteten sorgen für Abwechslung und sind ideal für Gästeplatten, Buffets oder besondere Anlässe, wenn die Auswahl nicht nur aus Scheiben bestehen soll."
      },
      {
        question: "Welche Kombination eignet sich für Gäste?",
        answer:
          "Eine Mischung aus mildem und kräftigerem Schinken sowie ein bis zwei Pasteten bietet eine gute Vielfalt, ohne die Platte zu überladen."
      },
      {
        question: "Wofür eignet sich Schinken besonders?",
        answer:
          "Schinken eignet sich für Brotzeit, Buffet, Snacks oder als Bestandteil einer Feinkostplatte mit Käse, Antipasti und Salami."
      }
    ]
  },
  {
    slug: "suppen-konserven",
    name: "Suppen & Konserven",
    eyebrow: "Gut vorbereitet",
    title: "Suppen und Konserven online kaufen für Vorrat und planbare Küche",
    description:
      "Praktische Vorratsprodukte für Tage, an denen die Küche gut vorbereitet sein muss.",
    imageSrc: "/images/categories/suppen-konserven.jpeg",
    shopHref: "https://worldofgourmet.de/Lutz-Suppen-TelloFix#products",
    introTitle: "Vorrat, der im Alltag hilft",
    introText:
      "Suppen und Konserven sind praktisch, wenn spontan gekocht wird, wenig Zeit bleibt oder der Vorrat zuverlässig gefüllt sein soll.",
    products: [
      {
        name: "Suppen",
        description: "Praktisch für planbare Mahlzeiten und verlässliche Küche.",
        href: "https://worldofgourmet.de/Lutz-Suppen-TelloFix#products"
      },
      {
        name: "Konserven im Glas",
        description: "Gut geeignet für Vorrat, Küche und spontane Mahlzeiten.",
        href: "https://worldofgourmet.de/Lutz-Suppen-TelloFix#products"
      },
      {
        name: "Haltbare Küchenhelfer",
        description: "Für Tage, an denen die Versorgung zuverlässig geplant sein soll.",
        href: "https://worldofgourmet.de/Lutz-Suppen-TelloFix#products"
      }
    ],
    faqs: [
      {
        question: "Warum lohnen sich Suppen und Konserven im Vorrat?",
        answer:
          "Sie helfen, wenn Gäste kommen, der Vorrat genutzt werden soll oder nicht frisch eingekauft wurde."
      },
      {
        question: "Sind Suppen und Konserven für Familien geeignet?",
        answer:
          "Ja, sie sind eine praktische Ergänzung für Haushalte, die verlässlich und ohne großen Aufwand kochen möchten."
      },
      {
        question: "Worauf sollte ich bei der Lagerung achten?",
        answer:
          "Lagern Sie die Produkte entsprechend der Hinweise auf dem Etikett und beachten Sie das Mindesthaltbarkeitsdatum."
      }
    ]
  },
  {
    slug: "fertiggerichte",
    name: "Fertiggerichte",
    eyebrow: "Verlässlich vorbereitet",
    title: "Fertiggerichte online kaufen für planbare Mahlzeiten",
    description:
      "Fertige Gerichte für Tage mit wenig Zeit: praktisch, verlässlich und geeignet, wenn eine warme Mahlzeit gut planbar sein soll.",
    imageSrc: "/images/categories/Fertiggerichte.jpeg",
    shopHref: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck",
    introTitle: "Warme Küche mit wenig Vorbereitungsaufwand",
    introText:
      "Fertiggerichte eignen sich für Vorrat, Büro, Vereine oder Situationen, in denen eine Mahlzeit verlässlich verfügbar sein soll.",
    products: [
      {
        name: "Fertige Fleischgerichte",
        description: "Praktisch, wenn eine herzhafte Mahlzeit verlässlich verfügbar sein soll.",
        href: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck"
      },
      {
        name: "Gerichte für den Vorrat",
        description: "Gut geeignet für spontane Mahlzeiten und planbare Küche.",
        href: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck"
      },
      {
        name: "Bewährte Klassiker",
        description: "Für Alltag, Pause und Situationen mit wenig Vorbereitungszeit.",
        href: "https://worldofgourmet.de/Fertiggerichte-Genuss-auf-Knopfdruck"
      }
    ],
    faqs: [
      {
        question: "Wann sind Fertiggerichte besonders praktisch?",
        answer:
          "Sie sind praktisch, wenn wenig Zeit bleibt, der Vorrat helfen soll oder eine warme Mahlzeit planbar verfügbar sein soll."
      },
      {
        question: "Sind Fertiggerichte auch für Vereine geeignet?",
        answer:
          "Ja, je nach Produkt und Menge können Fertiggerichte bei planbarer Verpflegung eine praktische Unterstützung sein."
      },
      {
        question: "Wie bereite ich Fertiggerichte zu?",
        answer:
          "Die Zubereitung hängt vom jeweiligen Artikel ab. Bitte beachten Sie immer die Angaben auf der Produktseite oder Verpackung."
      }
    ]
  },
  {
    slug: "kaese",
    name: "Käse",
    eyebrow: "Für Brotzeit und Platte",
    title: "Käse online kaufen für Brotzeit, Käseplatte und Gäste",
    description:
      "Käsespezialitäten für den täglichen Einkauf, kalte Platten, Gäste und die Kombination mit Wurstwaren, Antipasti und Brot.",
    imageSrc: "/images/categories/käse.jpeg",
    shopHref: "https://worldofgourmet.de/Kaesespezialitaeten",
    introTitle: "Käse für Alltag, Platten und besondere Anlässe",
    introText:
      "Käse passt zur Brotzeit, zum Abendessen, zu Gästen und zum Buffet. Besonders gut lässt er sich mit Antipasti, Schinken und Salami kombinieren.",
    products: [
      {
        name: "Käsespezialitäten",
        description: "Für Brotzeit, kalte Platten und Abende mit Gästen.",
        href: "https://worldofgourmet.de/Kaesespezialitaeten"
      },
      {
        name: "Käse für Platten",
        description: "Ein guter Einstieg für Gäste, Feiern und Buffets.",
        href: "https://worldofgourmet.de/Kaesespezialitaeten"
      },
      {
        name: "Käse für den Alltag",
        description: "Praktisch für Snacks, Brot und einfache Mahlzeiten.",
        href: "https://worldofgourmet.de/Kaesespezialitaeten"
      }
    ],
    faqs: [
      {
        question: "Wozu passt Käse besonders gut?",
        answer:
          "Käse passt zu Brot, Antipasti, Schinken, Salami, Früchten und kalten Platten."
      },
      {
        question: "Eignet sich Käse für Buffets?",
        answer:
          "Ja, Käse ist ein vielseitiger Bestandteil von Buffets, Platten und Brotzeitangeboten."
      },
      {
        question: "Wie kombiniere ich Käse mit anderen Kategorien?",
        answer:
          "Eine einfache Kombination besteht aus Käse, Antipasti, Salami, Schinken und frischem Brot."
      }
    ]
  },
  {
    slug: "grill-saison",
    name: "Grill-Saison",
    eyebrow: "Für Rost und Runde",
    title: "Grill-Saison planen: Fleisch, Antipasti, Käse und Beilagen",
    description:
      "Grillabend planen mit Fleisch, Antipasti, Käse, Beilagen und Brot: klare Mengen, passende Kombinationen und Shop-Einstiege für BBQ und Gartenfest.",
    imageSrc: "/images/categories/grill-saison.jpeg",
    shopHref: "https://worldofgourmet.de/Grill-Saison",
    introTitle: "Grill-Menü planen: erst Personen, dann Mengen",
    introText:
      "Für ein kleines BBQ reichen wenige Sorten. Für 5-10 Personen planen Sie Fleisch, Antipasti, Käse, Beilagen und Brot getrennt. Bei vielen Beilagen reduzieren Sie die Fleischmenge und wählen lieber klare Kombinationen als zu viele Einzelprodukte.",
    products: [
      {
        name: "Herzhafte Grillspezialitäten",
        description:
          "Als Fleischbasis wählen: grob 150-350 g pro Person, je nach Beilagen und Hunger.",
        href: "https://worldofgourmet.de/Grill-Saison"
      },
      {
        name: "Begleiter für Buffet und Platte",
        description:
          "Antipasti, Käse und Brot ergänzen Fleisch, damit das BBQ nicht nur aus Grillgut besteht.",
        href: "https://worldofgourmet.de/Grill-Saison"
      },
      {
        name: "Beilagen und Reserve für längere Abende",
        description:
          "Für 10+ Personen lieber Nachlegeportionen vorbereiten als alle Produkte sofort auf den Tisch stellen.",
        href: "https://worldofgourmet.de/Grill-Saison"
      }
    ],
    faqs: [
      {
        question: "Wie plane ich ein Grill-Menü ohne zu viel einzukaufen?",
        answer:
          "Starten Sie mit der Personenzahl. Danach planen Sie Fleisch, Antipasti/Gemüse, Käse, Beilagen und Brot getrennt. Bei vielen Beilagen reicht weniger Fleisch."
      },
      {
        question: "Welche Kategorien passen zu einem BBQ?",
        answer:
          "Fleisch trägt das Hauptgericht. Antipasti oder Gemüse geben Ausgleich, Käse bringt eine milde Komponente, Salami oder Dauerwurst passt zu Brot und kalten Platten."
      },
      {
        question: "Was kann ich vor dem Grillen vorbereiten?",
        answer:
          "Brot schneiden, Käse portionieren, Antipasti in Schalen geben und kalte Beilagen bereitstellen. Produktangaben zu Lagerung und Kühlung bleiben maßgeblich."
      }
    ]
  },
  {
    slug: "grossgebinde",
    name: "Großgebinde",
    eyebrow: "Mehr Vorrat, weniger Aufwand",
    title: "Großgebinde online kaufen für Gastronomie, Vereine und Familien",
    description:
      "Praktische Größen für regelmäßige Verpflegung, größere Runden, Veranstaltungen, Familien, Vereine und Gastronomie.",
    imageSrc: "/images/categories/Großgebinde.jpeg",
    shopHref: "https://worldofgourmet.de/Gastro-Metzgerbedarf",
    introTitle: "Praktisch, wenn mehr gebraucht wird",
    introText:
      "Großgebinde helfen, wenn Sie planbar einkaufen, größere Mengen benötigen oder regelmäßig mehrere Personen versorgen.",
    products: [
      {
        name: "Artikel für Gastronomiebedarf",
        description: "Praktische Auswahl für professionelle und regelmäßige Nutzung.",
        href: "https://worldofgourmet.de/Gastro-Metzgerbedarf"
      },
      {
        name: "Produkte für Vereine",
        description: "Geeignet für Veranstaltungen, Teams und wiederkehrende Verpflegung.",
        href: "https://worldofgourmet.de/Gastro-Metzgerbedarf"
      },
      {
        name: "Vorratsgrößen",
        description: "Für Haushalte und Gruppen, die weniger oft nachkaufen möchten.",
        href: "https://worldofgourmet.de/Gastro-Metzgerbedarf"
      }
    ],
    faqs: [
      {
        question: "Für wen sind Großgebinde geeignet?",
        answer:
          "Großgebinde eignen sich für Gastronomie, Vereine, Familien, Veranstaltungen und alle, die regelmäßig größere Mengen benötigen."
      },
      {
        question: "Lohnen sich Großgebinde auch für private Haushalte?",
        answer:
          "Ja, besonders wenn häufig gekocht, Gäste bewirtet oder Vorrat geplant wird."
      },
      {
        question: "Was sollte ich vor dem Kauf größerer Mengen beachten?",
        answer:
          "Prüfen Sie Lagerplatz, Haltbarkeit, Kühlung und den geplanten Verbrauch des jeweiligen Artikels."
      }
    ]
  }
];

export function getCategoryPage(slug: string) {
  return categoryPages.find((category) => category.slug === slug);
}

const categoryGuides: Record<string, CategoryGuide> = {
  antipasti: {
    audienceTitle: "Wann Antipasti die richtige Wahl sind",
    audienceText:
      "Antipasti sind die richtige Wahl, wenn eine Platte Gemüse, Säure oder eine sofort servierbare Beilage braucht. Für Brotzeit reichen 2-3 Sorten. Für 4-8 Gäste planen Sie 4-5 Bausteine. Für Buffet zählen getrennte Schalen und kleine Nachlegeportionen.",
    qualityTitle: "Worauf es bei der Auswahl ankommt",
    qualityText:
      "Achten Sie zuerst auf die Funktion: Oliven geben Würze, getrocknete Tomaten bringen Süße und Säure, Paprika Farbe, Artischocken eine mildere Gemüsekomponente. Wenn Salami oder Schinken geplant sind, eher milde Antipasti wählen. Wenn Käse dominiert, dürfen Oliven oder Paprika stärker ausfallen.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Für 2-4 Personen reichen 80-120 g Antipasti pro Person, wenn sie sichtbar zur Brotzeit gehören. Für Buffet planen Sie 60-80 g pro Person und stellen feuchte Produkte in Schalen. Brot bleibt getrennt. Kaufen Sie lieber 3-5 klar unterschiedliche Sorten als viele ähnliche Varianten."
  },
  "salami-dauerwurst": {
    audienceTitle: "Salami & Dauerwurst - was den Unterschied macht",
    audienceText:
      "Salami gehört zu den bekanntesten Wurstspezialitäten und ist ein Klassiker für viele Gelegenheiten. Typisch sind ihre würzige Note, die feste Konsistenz und die gute Haltbarkeit. Dauerwurst ist ein Oberbegriff für verschiedene haltbare Wurstsorten, die sich besonders gut für Vorrat und unterwegs eignen. Wenn Sie Salami online kaufen wollen, haben Sie die Wahl zwischen milden Varianten für den Alltag und kräftig gewürzten Sorten für intensiveren Geschmack.",
    qualityTitle: "Welche Salami passt zu welchem Anlass?",
    qualityText:
      "Für die klassische Brotzeit eignen sich vor allem milde bis mittelwürzige Salami-Sorten. Für Gästeplatten darf es abwechslungsreicher sein: Kombinieren Sie mild, würzig und kräftig. Für Buffet und Feiern sind schnittfeste Varianten sinnvoll, weil sie sich gut vorbereiten und nachlegen lassen. Für unterwegs und Vorrat ist Dauerwurst die praktische Wahl.",
    usageTitle: "Tipps zur Auswahl und Kombination",
    usageText:
      "Die richtige Auswahl hängt vom Einsatz ab. Wer vielseitig planen möchte, kombiniert unterschiedliche Geschmacksrichtungen: mild, würzig und kräftig. Besonders gut passt Salami zu frischem Brot, Käsevariationen, eingelegtem Gemüse, Antipasti, Senf oder Dips. Für eine abwechslungsreiche Platte lässt sich die Auswahl mit Schinken oder weiteren Wurstspezialitäten ergänzen."
  },
  "hausmacher-wurst": {
    audienceTitle: "Für wen Hausmacher Wurst geeignet ist",
    audienceText:
      "Hausmacher Wurst richtet sich an Kunden, die traditionelle, kräftige Wurstwaren für Brotzeit, rustikale Platten und bodenständige Mahlzeiten suchen. Sie passt zu Haushalten, die bewusst einkaufen, aber auch zu Vereinen, Teams und Gastgebern, die eine herzhafte Auswahl mit klarer Herkunftsanmutung anbieten möchten.",
    qualityTitle: "Worauf bei Hausmacher Wurst geachtet wird",
    qualityText:
      "Eine sinnvolle Auswahl bei Hausmacher Wurst braucht nachvollziehbare Klassiker statt beliebiger Vielfalt. Produkte wie Leberwurst, Blutwurst, Pressack oder Streichwurst müssen zu Brot, Senf, Gurken und einfachen Beilagen passen. Entscheidend sind kräftiger Geschmack, geeignete Portionierung und eine Verwendung, die Kunden ohne lange Erklärung verstehen.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Hausmacher Wurst eignet sich für Brotzeitbretter, rustikale Buffets, Vereinsabende und einfache warme oder kalte Mahlzeiten. Besonders gut funktioniert sie mit Bauernbrot, Senf, eingelegten Gurken, Antipasti oder Käse. Für größere Runden ist sie sinnvoll, wenn eine bodenständige, gut planbare Auswahl gefragt ist."
  },
  "schinken-pasteten": {
    audienceTitle: "Für wen Schinken und Pasteten passen",
    audienceText:
      "Schinken und Pasteten sind geeignet für Kunden, die eine kalte Platte, Vorspeise oder ein Buffet bewusst feiner ausrichten möchten. Die Kategorie spricht Gastgeber, Haushalte mit besonderen Anlässen und Käufer an, die nicht nur Basisprodukte suchen, sondern eine Auswahl mit ruhiger, hochwertiger Wirkung.",
    qualityTitle: "Feine Auswahl statt beliebiger Ergänzung",
    qualityText:
      "Bei Schinken und Pasteten kommt es darauf an, dass die Produkte eine Platte klar aufwerten, ohne ins Überladene zu kippen. Kochschinken, Rohschinken und Pasteten sollten mit Käse, Antipasti, Salami und Brot harmonieren. Eine fachlich sinnvolle Auswahl berücksichtigt Aromatik, Schnittbild, Servierbarkeit und den Anlass.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Schinken und Pasteten passen zu Vorspeisen, kalten Buffets, Feinkostplatten und besonderen Abenden mit Gästen. Sie lassen sich mit Käse, Antipasti und Brot kombinieren oder als eigener Schwerpunkt auf einer Platte einsetzen. Für festlichere Anlässe bieten sie eine gute Möglichkeit, die Auswahl gezielt feiner zu gestalten."
  },
  kaese: {
    audienceTitle: "Für wen Käse eine passende Kategorie ist",
    audienceText:
      "Käse ist sinnvoll für Kunden, die Brotzeit, Platten, Gästeabende oder Buffets mit einer vielseitigen Komponente ergänzen möchten. Die Kategorie passt zu Haushalten, Gastgebern und bewussten Einkäufern, die Käse nicht nur als Snack, sondern als festen Bestandteil einer abgestimmten Feinkostauswahl verstehen.",
    qualityTitle: "Worauf bei Käse geachtet wird",
    qualityText:
      "Eine gute Käseauswahl muss zu mehreren Situationen passen: Brotzeit, Platte, Buffet und Kombination mit Wurstwaren oder Antipasti. Wichtig sind nachvollziehbare Sorten, gute Portionierbarkeit und ein Einsatz, der für Kunden klar verständlich bleibt. Käse sollte nicht isoliert gedacht werden, sondern als Teil einer stimmigen Auswahl.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Käse lässt sich mit Brot, Antipasti, Salami, Schinken, Pasteten und Früchten kombinieren. Für Gästeplatten empfiehlt sich eine Mischung aus milden und kräftigeren Komponenten. Für den Alltag eignet sich Käse als Brotzeitbestandteil, für Buffets als gut planbarer Baustein, der viele andere Kategorien sinnvoll verbindet."
  },
  "suppen-konserven": {
    audienceTitle: "Für wen Suppen und Konserven sinnvoll sind",
    audienceText:
      "Suppen und Konserven eignen sich für Kunden, die ihren Vorrat verlässlich planen möchten. Die Kategorie passt zu Haushalten, Familien, Vereinen und allen, die für Tage vorsorgen wollen, an denen nicht frisch eingekauft oder aufwendig gekocht wird. Sie ist weniger Anlassprodukt als praktische Grundlage für planbare Küche.",
    qualityTitle: "Auswahl für verlässlichen Vorrat",
    qualityText:
      "Bei Vorratsprodukten zählt, dass sie verständlich einsetzbar, gut lagerfähig und im Alltag nützlich sind. Suppen, Konserven und haltbare Küchenhelfer sollten nicht nur Platz im Schrank füllen, sondern konkrete Situationen abdecken: schnelle warme Mahlzeit, Ergänzung zu Brotzeit, Reserve für Gäste oder Basis für einfache Küche.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Suppen und Konserven können als eigenständige Mahlzeit, Beilage oder Ergänzung zu weiteren Spezialitäten eingesetzt werden. Sie passen zum Vorratskauf, zur Familienküche, zu Vereinen und zu Situationen mit wenig Vorbereitungszeit. In Kombination mit Brot, Wurstwaren, Käse oder Antipasti entsteht eine vollständige, gut planbare Auswahl."
  },
  fertiggerichte: {
    audienceTitle: "Für wen Fertiggerichte geeignet sind",
    audienceText:
      "Fertiggerichte sind sinnvoll für Kunden, die eine warme Mahlzeit planbar verfügbar haben möchten, ohne auf eine fachlich ausgewählte Produktlinie zu verzichten. Sie passen zu Haushalten, Büros, Vereinen, Vorratskäufen und Situationen, in denen Verlässlichkeit wichtiger ist als spontane Improvisation.",
    qualityTitle: "Worauf bei Fertiggerichten geachtet wird",
    qualityText:
      "Bei Fertiggerichten ist entscheidend, dass sie nicht als beliebige Notlösung wirken. Eine professionelle Auswahl achtet darauf, dass die Gerichte verständlich, herzhaft und passend zu realen Esssituationen sind. Wichtig sind Zubereitungshinweise, Lagerfähigkeit, Portionierung und die Möglichkeit, sie mit Beilagen sinnvoll zu ergänzen.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Fertiggerichte lassen sich mit Brot, Kartoffeln, Salat, Antipasti, Käse oder Konserven kombinieren. Sie eignen sich für schnelle Küche, Vorrat, Vereinsverpflegung oder als warme Ergänzung beim Grillabend. Für Endkunden ist wichtig, dass die Verwendung klar bleibt: erwärmen, passend ergänzen und planbar servieren."
  },
  "grill-saison": {
    audienceTitle: "Für wen die Grill-Saison sinnvoll ist",
    audienceText:
      "Die Kategorie hilft, wenn ein Grillabend nicht spontan zusammengewürfelt werden soll. Für 2-4 Personen reichen wenige Sorten. Für 5-10 Personen lohnt sich eine klare Aufteilung in Fleisch, Antipasti, Käse, Beilagen und Brot. Für 10+ Personen sind Nachlegeportionen wichtiger als eine überfüllte erste Platte.",
    qualityTitle: "Woran eine gute Grill-Auswahl erkennbar ist",
    qualityText:
      "Eine gute Grill-Auswahl hat eine erkennbare Rolle: Fleisch als Hauptteil, Antipasti oder Gemüse als Ausgleich, Käse als milde Komponente, Salami oder Dauerwurst für Brot und kalte Platten. So entsteht ein Menü, das warm und kalt funktioniert und nicht aus zu vielen ähnlichen Produkten besteht.",
    usageTitle: "Mengen und Einsatz richtig einschätzen",
    usageText:
      "Als Orientierung gelten 150-350 g Fleisch, 100-150 g Antipasti oder Gemüse, 100-150 g Beilagen und etwa 1/4 Baguette pro Person. Wenn viele Beilagen geplant sind, eher weniger Fleisch kaufen. Für Gäste lieber klare Kombinationen vorbereiten als möglichst viele Produkte nebeneinanderzustellen."
  },
  grossgebinde: {
    audienceTitle: "Für wen Großgebinde sinnvoll sind",
    audienceText:
      "Großgebinde sind für Kunden geeignet, die regelmäßig größere Mengen benötigen oder planbar verpflegen: Gastronomie, Vereine, Teams, Veranstaltungen, Familien und Haushalte mit hohem Verbrauch. Die Kategorie ist vor allem dann sinnvoll, wenn Lagerung, Haltbarkeit und Bedarf vor dem Kauf klar eingeschätzt werden.",
    qualityTitle: "Auswahl mit Blick auf Menge und Planung",
    qualityText:
      "Bei Großgebinden zählt nicht nur der Preis pro Einheit. Wichtig sind Verwendbarkeit, Lagerfähigkeit, Portionierung und ein realistischer Verbrauch. Eine fachlich sinnvolle Auswahl hilft dabei, größere Mengen nicht beliebig einzukaufen, sondern gezielt für Küche, Ausgabe, Vereinsabend oder regelmäßige Verpflegung zu planen.",
    usageTitle: "Verwendung und passende Anlässe",
    usageText:
      "Großgebinde eignen sich für wiederkehrende Verpflegung, größere Runden, Vereinsveranstaltungen und gastronomische Abläufe. Sie können Vorrat und Einkauf vereinfachen, wenn die Produkte regelmäßig gebraucht werden. Vor dem Kauf sollten Lagerplatz, Kühlung, Haltbarkeit und geplanter Verbrauch geprüft werden."
  }
};

export function getCategoryGuide(slug: string) {
  return categoryGuides[slug];
}

const relatedCategorySlugs: Record<string, string[]> = {
  antipasti: ["kaese", "salami-dauerwurst", "grill-saison"],
  "salami-dauerwurst": ["hausmacher-wurst", "kaese", "antipasti"],
  "hausmacher-wurst": ["salami-dauerwurst", "suppen-konserven", "grossgebinde"],
  "schinken-pasteten": ["kaese", "antipasti", "salami-dauerwurst"],
  "suppen-konserven": ["fertiggerichte", "grossgebinde", "hausmacher-wurst"],
  fertiggerichte: ["suppen-konserven", "grill-saison", "grossgebinde"],
  kaese: ["antipasti", "schinken-pasteten", "salami-dauerwurst"],
  "grill-saison": ["antipasti", "fertiggerichte", "kaese"],
  grossgebinde: ["fertiggerichte", "suppen-konserven", "hausmacher-wurst"]
};

export function getRelatedCategoryPages(slug: string) {
  const slugs = relatedCategorySlugs[slug] ?? [];

  return slugs
    .map((relatedSlug) => getCategoryPage(relatedSlug))
    .filter((category): category is CategoryPage => Boolean(category));
}
