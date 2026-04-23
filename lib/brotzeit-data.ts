export type BrotzeitLink = {
  href: string;
  label: string;
};

export type BrotzeitHero = {
  eyebrow: string;
  title: string;
  subline: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: BrotzeitLink;
  secondaryCta: BrotzeitLink;
};

export type BrotzeitHighlight = {
  title: string;
  description: string;
};

export type BrotzeitCategoryTeaser = {
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  links: BrotzeitLink[];
};

export type BrotzeitScenario = {
  title: string;
  label: string;
  description: string;
};

export type BrotzeitSelectionPoint = {
  title: string;
  description: string;
};

export type BrotzeitTrustPoint = {
  title: string;
  description: string;
};

export type BrotzeitFaq = {
  question: string;
  answer: string;
};

export type BrotzeitPageContent = {
  slug: string;
  canonical: string;
  seo: {
    title: string;
    description: string;
    focusKeyword: string;
  };
  breadcrumbLabel: string;
  hero: BrotzeitHero;
  intro: {
    eyebrow: string;
    title: string;
    text: string[];
  };
  highlights: BrotzeitHighlight[];
  categoryTeasers: BrotzeitCategoryTeaser[];
  scenarios: {
    eyebrow: string;
    title: string;
    description: string;
    items: BrotzeitScenario[];
  };
  selection: {
    eyebrow: string;
    title: string;
    description: string;
    points: BrotzeitSelectionPoint[];
    links: BrotzeitLink[];
  };
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    points: BrotzeitTrustPoint[];
  };
  faqs: BrotzeitFaq[];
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

export const brotzeitPageContent: BrotzeitPageContent = {
  slug: "fuer-die-brotzeit",
  canonical: "/fuer-die-brotzeit",
  seo: {
    title: "Feinkost für die Brotzeit kaufen | World of Gourmet",
    description:
      "Feinkost für die Brotzeit: Käse, Salami, Hausmacher Wurst, Schinken, Pasteten und Antipasti natürlich kombinieren und einfach online planen.",
    focusKeyword: "feinkost für die brotzeit"
  },
  breadcrumbLabel: "Für die Brotzeit",
  hero: {
    eyebrow: "Einkaufsanlass",
    title: "Feinkost für die Brotzeit - herzhaft, unkompliziert und gut kombiniert",
    subline:
      "Käse, Salami, Hausmacher Wurst, Schinken, Pasteten und Antipasti für eine Brotzeit, die ohne viel Vorbereitung auskommt und trotzdem bewusst zusammengestellt wirkt.",
    imageSrc: "/images/anwendungsbereiche/brotzeit.jpeg",
    imageAlt: "Feinkost-Auswahl mit Käse, Wurst und Antipasti für die Brotzeit",
    primaryCta: {
      href: "#kategorien",
      label: "Brotzeit-Kategorien ansehen"
    },
    secondaryCta: {
      href: "#auswahlhilfe",
      label: "Auswahlhilfe lesen"
    }
  },
  intro: {
    eyebrow: "Überblick",
    title: "Brotzeit mit Feinkost bewusst zusammenstellen",
    text: [
      "Eine gute Brotzeit lebt von wenigen, passenden Komponenten: etwas Herzhaftes, etwas Cremiges oder Mildes, dazu eine würzige Ergänzung und bei Bedarf mediterrane Begleiter. Auf dieser Seite finden Sie Orientierung für Feinkost für die Brotzeit - von Käse über Salami & Dauerwurst bis zu Hausmacher Wurst, Schinken & Pasteten und Antipasti. Die Auswahl eignet sich für ein unkompliziertes Abendbrot, eine herzhafte Pause, eine kleine Runde mit Besuch oder eine Platte, die schnell auf dem Tisch stehen soll. Statt lange zu kochen, geht es um Produkte, die sich sinnvoll kombinieren lassen und den Anlass klar abdecken."
    ]
  },
  highlights: [
    {
      title: "Herzhafte Basis",
      description:
        "Käse, Salami und Hausmacher Wurst bilden eine bodenständige Grundlage für Brotzeit und Abendbrot."
    },
    {
      title: "Feine Ergänzung",
      description:
        "Schinken, Pasteten und Antipasti bringen Abwechslung auf die Platte, ohne die Zusammenstellung kompliziert zu machen."
    },
    {
      title: "Schnell servierbar",
      description:
        "Viele Komponenten lassen sich direkt aufschneiden, anrichten oder mit Brot und Beilagen kombinieren."
    },
    {
      title: "Für Alltag und Besuch",
      description:
        "Die Auswahl passt für einfache Mahlzeiten zuhause ebenso wie für kleine Runden mit Gästen."
    }
  ],
  categoryTeasers: [
    {
      name: "Käse",
      eyebrow: "Mild bis kräftig",
      title: "Käse für Brotzeit und Abendbrot",
      description:
        "Käse bringt eine milde, cremige oder würzige Komponente auf die Brotzeitplatte. Er passt zu Wurst, Schinken, Antipasti und Brot und macht die Auswahl auch ohne warme Küche vollständig.",
      href: "/kategorien/kaese",
      imageSrc: "/images/categories/käse.jpeg",
      links: [{ href: "/kategorien/kaese", label: "Käse für die Brotzeit ansehen" }]
    },
    {
      name: "Salami & Dauerwurst",
      eyebrow: "Schnittfest und herzhaft",
      title: "Salami & Dauerwurst als Brotzeit-Klassiker",
      description:
        "Salami und Dauerwurst eignen sich für eine herzhafte Brotzeit, weil sie gut portionierbar sind und kräftigen Geschmack mitbringen. Besonders praktisch, wenn die Auswahl schnell stehen soll.",
      href: "/kategorien/salami-dauerwurst",
      imageSrc: "/images/categories/Salami.jpeg",
      links: [
        { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst entdecken" }
      ]
    },
    {
      name: "Hausmacher Wurst",
      eyebrow: "Deftig und traditionell",
      title: "Hausmacher Wurst für eine rustikale Brotzeit",
      description:
        "Hausmacher Wurst passt zu einer kräftigen, bodenständigen Brotzeit. Sie ergänzt Brot, Käse und Antipasti um deftige Spezialitäten, die gerade bei unkomplizierten Mahlzeiten gut funktionieren.",
      href: "/kategorien/hausmacher-wurst",
      imageSrc: "/images/categories/hausmacher.jpeg",
      links: [{ href: "/kategorien/hausmacher-wurst", label: "Hausmacher Wurst auswählen" }]
    },
    {
      name: "Schinken & Pasteten",
      eyebrow: "Feiner auf der Platte",
      title: "Schinken & Pasteten für besondere Brotzeitplatten",
      description:
        "Schinken und Pasteten geben der Brotzeit eine feinere Richtung. Sie passen zu Käse, Salami und Brot, wenn die Platte etwas abwechslungsreicher oder gastfreundlicher wirken soll.",
      href: "/kategorien/schinken-pasteten",
      imageSrc: "/images/categories/schinken.jpeg",
      links: [{ href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten kombinieren" }]
    },
    {
      name: "Antipasti",
      eyebrow: "Mediterrane Begleiter",
      title: "Antipasti als frische Ergänzung zur Brotzeit",
      description:
        "Antipasti lockern eine herzhafte Brotzeit auf und passen gut zu Käse, Wurst und Schinken. Sie bringen eine mediterrane Note auf den Tisch und sind schnell serviert.",
      href: "/kategorien/antipasti",
      imageSrc: "/images/categories/antipasti.jpeg",
      links: [{ href: "/kategorien/antipasti", label: "Antipasti zur Brotzeit planen" }]
    }
  ],
  scenarios: {
    eyebrow: "Brotzeit-Ideen",
    title: "Drei Situationen, in denen eine gute Brotzeit passt",
    description:
      "Ob Alltag, Besuch oder schnelle Mahlzeit: Eine Brotzeit lässt sich mit wenigen passenden Spezialitäten flexibel zusammenstellen.",
    items: [
      {
        title: "Klassische Brotzeit zuhause",
        label: "Zuhause",
        description:
          "Für ein unkompliziertes Abendbrot reichen oft wenige gut gewählte Komponenten: Käse, etwas Salami oder Hausmacher Wurst, dazu Brot und eine kleine Ergänzung wie Antipasti. So entsteht eine herzhafte Mahlzeit, die ohne Kochen auskommt und trotzdem nicht beliebig wirkt."
      },
      {
        title: "Brotzeit für Besuch oder kleine Runde",
        label: "Gäste",
        description:
          "Wenn Besuch kommt, darf die Brotzeit etwas breiter ausfallen. Eine Kombination aus Käse, Salami & Dauerwurst, Schinken oder Pasteten und Antipasti wirkt abwechslungsreich, bleibt aber gut planbar. Die Auswahl lässt sich als Platte servieren und nach Geschmack ergänzen."
      },
      {
        title: "Schnelle herzhafte Auswahl ohne großen Aufwand",
        label: "Schnell",
        description:
          "Für Tage, an denen es unkompliziert sein soll, helfen Produkte, die direkt servierbar sind. Käse, Dauerwurst, Pasteten oder Antipasti lassen sich ohne lange Vorbereitung kombinieren. Das ist praktisch für Pausen, spontane Abende oder eine kleine Brotzeit zwischendurch."
      }
    ]
  },
  selection: {
    eyebrow: "Auswahlhilfe",
    title: "So lässt sich eine Brotzeit ausgewogen zusammenstellen",
    description:
      "Eine gute Brotzeit braucht keine lange Liste. Wichtig ist eine sinnvolle Mischung aus milden, kräftigen und ergänzenden Komponenten, damit die Auswahl rund wirkt und zum Anlass passt.",
    points: [
      {
        title: "Mit einer herzhaften Basis beginnen",
        description:
          "Käse und Wurst sind die naheliegende Grundlage. Wer es klassisch mag, kombiniert Käse mit Salami & Dauerwurst oder Hausmacher Wurst."
      },
      {
        title: "Milde und kräftige Elemente mischen",
        description:
          "Eine Brotzeit wirkt ausgewogener, wenn nicht alles gleich intensiv schmeckt. Käse kann milder ausfallen, während Wurst, Schinken oder Pasteten für Würze sorgen."
      },
      {
        title: "Antipasti als Kontrast nutzen",
        description:
          "Antipasti bringen Abwechslung zu Käse und Wurst. Sie eignen sich besonders, wenn die Brotzeit nicht nur deftig, sondern etwas vielseitiger sein soll."
      },
      {
        title: "Nach Anlass planen",
        description:
          "Für den Alltag reicht oft eine kleine Auswahl. Für Besuch oder Buffet lohnt sich ein breiterer Mix aus Käse, Wurst, Schinken, Pasteten und Antipasti."
      }
    ],
    links: [
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet planen" },
      { href: "/#fuer-den-vorrat", label: "Feinkost für den Vorrat" },
      { href: "/rezepte-und-wissen", label: "Brotzeit-Ideen im Ratgeber" },
      { href: "/faq", label: "Fragen zu Auswahl und Bestellung" }
    ]
  },
  trust: {
    eyebrow: "Qualität und Vertrauen",
    title: "Warum die Brotzeit-Auswahl von World of Gourmet sinnvoll ist",
    description:
      "World of Gourmet bündelt Feinkost-Kategorien, die sich für eine Brotzeit gut nachvollziehbar kombinieren lassen. Im Mittelpunkt stehen keine beliebigen Trendprodukte, sondern Käse, Wurstwaren, Schinken, Pasteten und Antipasti mit klarem Einsatzbereich. Die Auswahl hilft dabei, eine herzhafte Brotzeit für Alltag, Besuch oder kleine Platten zusammenzustellen, ohne lange suchen zu müssen. Verbindliche Angaben zu Produkten, Bestellung und Service finden Sie im Onlineshop.",
    points: [
      {
        title: "Kuratierte Kategorien",
        description:
          "Die wichtigsten Brotzeit-Komponenten sind so gebündelt, dass die Auswahl schnell verständlich bleibt."
      },
      {
        title: "Professioneller Blick",
        description:
          "Die Sortimentslogik orientiert sich an Produkten, die für Brotzeit, Platten und Vorrat sinnvoll einsetzbar sind."
      },
      {
        title: "Unkomplizierte Zusammenstellung",
        description:
          "Käse, Wurst, Schinken, Pasteten und Antipasti lassen sich ohne aufwendige Vorbereitung kombinieren."
      }
    ]
  },
  faqs: [
    {
      question: "Was gehört zu einer guten Brotzeit?",
      answer:
        "Eine gute Brotzeit besteht meist aus wenigen passenden Komponenten: Käse, Wurst oder Schinken, Brot und einer Ergänzung wie Antipasti oder Pastete. Entscheidend ist eine Mischung aus milden und kräftigen Geschmäckern."
    },
    {
      question: "Welche Feinkost passt besonders gut zur Brotzeit?",
      answer:
        "Zur Brotzeit passen Käse, Salami & Dauerwurst, Hausmacher Wurst, Schinken & Pasteten sowie Antipasti. Diese Kategorien lassen sich gut kombinieren und ohne großen Aufwand servieren."
    },
    {
      question: "Wie stelle ich eine Brotzeit für Gäste zusammen?",
      answer:
        "Für Gäste empfiehlt sich eine breitere Auswahl: Käse als Basis, dazu Salami oder Hausmacher Wurst, etwas Schinken oder Pastete und Antipasti als Ergänzung. So entsteht eine Platte mit klarer Abwechslung."
    },
    {
      question: "Was passt zu Käse und Wurst bei einer Brotzeit?",
      answer:
        "Zu Käse und Wurst passen Schinken, Pasteten und Antipasti besonders gut. Sie ergänzen die Brotzeit um feinere, cremige oder mediterrane Komponenten."
    },
    {
      question: "Welche Produkte eignen sich für eine schnelle Brotzeit?",
      answer:
        "Für eine schnelle Brotzeit eignen sich Produkte, die direkt serviert oder einfach aufgeschnitten werden können: Käse, Salami & Dauerwurst, Hausmacher Wurst, Pasteten und Antipasti."
    }
  ],
  closingCta: {
    eyebrow: "Brotzeit planen",
    title: "Herzhafte Brotzeit online zusammenstellen",
    text:
      "Wählen Sie passende Kategorien für eine Brotzeit zuhause, für Besuch oder für eine schnelle herzhafte Mahlzeit ohne großen Aufwand.",
    href: "/sortiment",
    buttonLabel: "Brotzeit-Sortiment ansehen",
    asideTitle: "World of Gourmet",
    asideText:
      "Feinkost fürs Abendbrot, für kleine Runden und für herzhafte Brotzeit-Ideen."
  }
};
