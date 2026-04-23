import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaLink } from "@/components/cta-link";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/ui/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import {
  categoryPages,
  getCategoryGuide,
  getCategoryPage,
  getRelatedCategoryPages
} from "@/lib/category-page-data";
import { getCategoryAnchorLabel } from "@/lib/internal-links";
import { getProductSlug } from "@/lib/product-page-data";
import {
  createBreadcrumbSchema,
  createCategoryMetadata,
  createCategoryCollectionSchema,
  getCategorySeo
} from "@/lib/seo";

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

type CategoryDecisionData = {
  decisionTitle?: string;
  decisionIntro?: string;
  fit: Array<{
    occasion: string;
    recommendation: string;
    reason: string;
    selection?: string[];
  }>;
  comparison?: {
    title: string;
    items: Array<{
      title: string;
      text: string;
    }>;
    advice: string;
  };
  amounts: Array<{
    useCase: string;
    amount: string;
    note: string;
  }>;
  amountTitle?: string;
  combinations: string[];
  combinationTitle?: string;
  mistakes: Array<string | { mistake: string; solution: string }>;
  mistakesTitle?: string;
  recommendation: {
    title: string;
    text: string;
  };
  recommendationLabel?: string;
  checklist?: string[];
  checklistTitle?: string;
  links: Array<{
    href: string;
    label: string;
    context: string;
  }>;
};

type LinkedCopy = {
  before: string;
  href: string;
  label: string;
  after: string;
};

type CategoryInternalLinkData = {
  intro: LinkedCopy;
  seoSentences: LinkedCopy[];
  faq: {
    question: string;
    answer: LinkedCopy;
  };
  related: Array<{
    category: string;
    text: string;
    href: string;
    cta: string;
  }>;
  conversionLinks: Array<{
    href: string;
    label: string;
  }>;
};

const foodLinkClass =
  "border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper";

const internalLinkData: Record<string, CategoryInternalLinkData> = {
  antipasti: {
    intro: {
      before: "Antipasti eignen sich besonders gut als mediterraner Einstieg und lassen sich für Gästeplatten mit ",
      href: "/kategorien/schinken-pasteten",
      label: "Schinken & Pasteten",
      after: " fein ergänzen."
    },
    seoSentences: [
      {
        before: "Für eine herzhaftere Platte passen Antipasti sehr gut zu ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: ", weil Würze und Gemüse sich sinnvoll ausgleichen."
      },
      {
        before: "Wenn die Auswahl für mehrere Personen gedacht ist, hilft die Seite ",
        href: "/fuer-gaeste-und-buffet",
        label: "Feinkost für Gäste & Buffet",
        after: " bei Mengen und Kombinationen."
      },
      {
        before: "Für eine etwas feinere Vorspeise können Antipasti mit ",
        href: "/kategorien/schinken-pasteten",
        label: "Schinken & Pasteten",
        after: " kombiniert werden."
      }
    ],
    faq: {
      question: "Was passt gut zu Antipasti?",
      answer: {
        before: "Gut passen Brot, Käse, ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: " sowie Schinken; so entsteht schnell eine vollständige Feinkostplatte."
      }
    },
    related: [
      { category: "Schinken & Pasteten", text: "Ergänzt Antipasti für feinere Gästeplatten.", href: "/kategorien/schinken-pasteten", cta: "Schinken ansehen" },
      { category: "Salami & Dauerwurst", text: "Bringt herzhafte Würze zur mediterranen Auswahl.", href: "/kategorien/salami-dauerwurst", cta: "Salami ergänzen" },
      { category: "Gäste & Buffet", text: "Hilft bei Planung für mehrere Personen.", href: "/fuer-gaeste-und-buffet", cta: "Für Gäste planen" }
    ],
    conversionLinks: [
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet planen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst zur Antipasti-Platte ergänzen" }
    ]
  },
  "salami-dauerwurst": {
    intro: {
      before: "Salami und Dauerwurst sind herzhafte Klassiker für Brotzeit und Platte; mit ",
      href: "/kategorien/antipasti",
      label: "Antipasti",
      after: " wird die Auswahl frischer und abwechslungsreicher."
    },
    seoSentences: [
      {
        before: "Für eine einfache Brotzeit lässt sich Salami gut mit der Seite ",
        href: "/fuer-die-brotzeit",
        label: "Feinkost für die Brotzeit",
        after: " verbinden."
      },
      {
        before: "Wenn die Platte feiner wirken soll, passen ",
        href: "/kategorien/schinken-pasteten",
        label: "Schinken & Pasteten",
        after: " als Ergänzung dazu."
      },
      {
        before: "Zu kräftiger Dauerwurst bringen ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " eine mediterrane und leichtere Komponente."
      }
    ],
    faq: {
      question: "Was passt gut zu Salami?",
      answer: {
        before: "Brot, Käse, Senf und ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " passen gut zu Salami, weil sie Würze und Frische ausgleichen."
      }
    },
    related: [
      { category: "Antipasti", text: "Bringt Gemüse, Säure und mediterrane Abwechslung.", href: "/kategorien/antipasti", cta: "Antipasti ergänzen" },
      { category: "Brotzeit", text: "Hilft bei einer schnellen, vollständigen Auswahl.", href: "/fuer-die-brotzeit", cta: "Brotzeit zusammenstellen" },
      { category: "Schinken & Pasteten", text: "Macht Platten etwas feiner und vielseitiger.", href: "/kategorien/schinken-pasteten", cta: "Schinken ergänzen" }
    ],
    conversionLinks: [
      { href: "/fuer-die-brotzeit", label: "Brotzeit mit Salami zusammenstellen" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten für die Gästeplatte ergänzen" }
    ]
  },
  "schinken-pasteten": {
    intro: {
      before: "Schinken und Pasteten eignen sich für feine Platten und besondere Anlässe; mit ",
      href: "/kategorien/antipasti",
      label: "Antipasti",
      after: " entsteht schnell mehr Abwechslung."
    },
    seoSentences: [
      {
        before: "Für eine herzhafte Gästeplatte lassen sich Schinken und Pasteten gut mit ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: " kombinieren."
      },
      {
        before: "Wenn mehrere Personen geplant sind, führt ",
        href: "/fuer-gaeste-und-buffet",
        label: "Feinkost für Gäste & Buffet",
        after: " zur passenden Anlassauswahl."
      },
      {
        before: "Zu mildem Schinken bringen ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " mediterrane Würze und eine leichte Gemüsekomponente."
      }
    ],
    faq: {
      question: "Welche Auswahl eignet sich für Gäste?",
      answer: {
        before: "Eine gute Basis sind milder Schinken, eine Pastete, Brot und ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " als abwechslungsreiche Ergänzung."
      }
    },
    related: [
      { category: "Antipasti", text: "Ergänzt Schinkenplatten mit mediterraner Frische.", href: "/kategorien/antipasti", cta: "Antipasti ansehen" },
      { category: "Salami & Dauerwurst", text: "Sorgt für mehr herzhafte Auswahl.", href: "/kategorien/salami-dauerwurst", cta: "Salami ergänzen" },
      { category: "Gäste & Buffet", text: "Unterstützt bei Planung und Mengen.", href: "/fuer-gaeste-und-buffet", cta: "Für Gäste planen" }
    ],
    conversionLinks: [
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet planen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst zur Platte ergänzen" }
    ]
  },
  "hausmacher-wurst": {
    intro: {
      before: "Hausmacher Wurst passt zu rustikaler Brotzeit und herzhaften Platten; mit ",
      href: "/kategorien/salami-dauerwurst",
      label: "Salami & Dauerwurst",
      after: " wird die Auswahl breiter."
    },
    seoSentences: [
      {
        before: "Für eine rustikale Platte bringen ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " eine würzige Beilage zu Hausmacher Wurst."
      },
      {
        before: "Wenn neben kalter Brotzeit auch schnell etwas Warmes auf den Tisch soll, passen ",
        href: "/kategorien/fertiggerichte",
        label: "Fertiggerichte",
        after: " als Ergänzung."
      },
      {
        before: "Mit ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: " lässt sich die Wurstauswahl für Brotzeit und Gäste erweitern."
      }
    ],
    faq: {
      question: "Wozu passt Hausmacher Wurst?",
      answer: {
        before: "Hausmacher Wurst passt zu Brot, Senf, Gurken und ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " als würziger Ergänzung."
      }
    },
    related: [
      { category: "Salami & Dauerwurst", text: "Erweitert die rustikale Wurstauswahl.", href: "/kategorien/salami-dauerwurst", cta: "Salami ergänzen" },
      { category: "Antipasti", text: "Bringt mediterrane Beilage und Abwechslung.", href: "/kategorien/antipasti", cta: "Antipasti ansehen" },
      { category: "Fertiggerichte", text: "Praktisch, wenn zusätzlich eine warme Mahlzeit geplant ist.", href: "/kategorien/fertiggerichte", cta: "Fertiggerichte ansehen" }
    ],
    conversionLinks: [
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst zur Brotzeit ergänzen" },
      { href: "/kategorien/fertiggerichte", label: "Fertiggerichte für schnelle Mahlzeiten ansehen" }
    ]
  },
  "grill-saison": {
    intro: {
      before: "Grillwürste sind die herzhafte Basis für Grillabend und Gartenfest; mit ",
      href: "/kategorien/antipasti",
      label: "Antipasti",
      after: " kommen passende kalte Beilagen dazu."
    },
    seoSentences: [
      {
        before: "Für kalte Platten neben dem Grill passen ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: " als gut vorbereitbare Ergänzung."
      },
      {
        before: "Wenn mehrere Gäste kommen, hilft ",
        href: "/fuer-gaeste-und-buffet",
        label: "Feinkost für Gäste & Buffet",
        after: " bei einer vollständigen Auswahl."
      },
      {
        before: "",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " ergänzen Grillwürste mit mediterranen Beilagen, die sich schnell servieren lassen."
      }
    ],
    faq: {
      question: "Was passt zu Grillwürsten?",
      answer: {
        before: "Zu Grillwürsten passen Brot, Senf, ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " und Salami als kalte Ergänzung für den Tisch."
      }
    },
    related: [
      { category: "Antipasti", text: "Kalte Beilage für Grillabend und Buffet.", href: "/kategorien/antipasti", cta: "Antipasti ergänzen" },
      { category: "Salami & Dauerwurst", text: "Ergänzt kalte Platten neben dem Grill.", href: "/kategorien/salami-dauerwurst", cta: "Salami ansehen" },
      { category: "Gäste & Buffet", text: "Hilft bei Planung für größere Runden.", href: "/fuer-gaeste-und-buffet", cta: "Für Gäste planen" }
    ],
    conversionLinks: [
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet planen" },
      { href: "/kategorien/antipasti", label: "Antipasti als Beilage zum Grillen ergänzen" }
    ]
  },
  fertiggerichte: {
    intro: {
      before: "Fertiggerichte helfen, wenn schnell etwas Warmes auf den Tisch soll; mit ",
      href: "/kategorien/antipasti",
      label: "Antipasti",
      after: " wird daraus eine einfache vollständige Mahlzeit."
    },
    seoSentences: [
      {
        before: "Für eine herzhaftere Ergänzung passen ",
        href: "/kategorien/hausmacher-wurst",
        label: "Hausmacher Wurst",
        after: " und Brot gut zu schnellen Mahlzeiten."
      },
      {
        before: "Wenn zusätzlich eine kalte Brotzeit geplant ist, bietet ",
        href: "/kategorien/salami-dauerwurst",
        label: "Salami & Dauerwurst",
        after: " passende Vorrats- und Snackprodukte."
      },
      {
        before: "",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " eignen sich als schnelle Beilage, wenn Fertiggerichte mit etwas Frischem oder Würzigem ergänzt werden sollen."
      }
    ],
    faq: {
      question: "Was passt zu Fertiggerichten?",
      answer: {
        before: "Zu Fertiggerichten passen Brot, Salat, ",
        href: "/kategorien/antipasti",
        label: "Antipasti",
        after: " oder Hausmacher Wurst als herzhafte Ergänzung."
      }
    },
    related: [
      { category: "Antipasti", text: "Schnelle Beilage für warme Mahlzeiten.", href: "/kategorien/antipasti", cta: "Antipasti ergänzen" },
      { category: "Hausmacher Wurst", text: "Herzhaft und rustikal für zusätzliche Sättigung.", href: "/kategorien/hausmacher-wurst", cta: "Hausmacher Wurst ansehen" },
      { category: "Salami & Dauerwurst", text: "Praktisch für Vorrat, Snack und kalte Ergänzung.", href: "/kategorien/salami-dauerwurst", cta: "Salami ansehen" }
    ],
    conversionLinks: [
      { href: "/kategorien/antipasti", label: "Antipasti als Beilage ergänzen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst für Vorrat und Snack ansehen" }
    ]
  }
};

const categoryDecisionData: Record<string, CategoryDecisionData> = {
  antipasti: {
    fit: [
      {
        occasion: "Brotzeit (2-4 Personen)",
        recommendation: "Wählen Sie 2-3 Sorten: Oliven, getrocknete Tomaten und Paprika.",
        reason: "Das ergänzt Brot, Käse oder Salami, ohne die Brotzeit zu überladen.",
        selection: ["Oliven", "getrocknete Tomaten", "Paprika", "Käse oder Salami", "Brot separat"]
      },
      {
        occasion: "Gäste (4-8 Personen)",
        recommendation: "Planen Sie 4-5 Bausteine: Oliven, Tomaten, Paprika, Artischocken und Käse oder Schinken.",
        reason: "So entstehen milde, würzige und säuerliche Punkte auf der Platte, ohne Dopplungen.",
        selection: ["Oliven", "getrocknete Tomaten", "Paprika", "Artischocken", "Käse oder Schinken"]
      },
      {
        occasion: "Buffet",
        recommendation: "Nutzen Sie 5-8 Produkte und richten Sie feuchte Antipasti getrennt in Schalen an.",
        reason: "Vielfalt entsteht über unterschiedliche Rollen: mild, würzig, säuerlich, sättigend und nachlegbar.",
        selection: ["Oliven", "Tomaten", "Paprika", "Artischocken", "Zucchini", "Aubergine", "Käse", "Brot getrennt"]
      }
    ],
    amounts: [
      { useCase: "Brotzeit", amount: "80-120 g pro Person", note: "wenn Antipasti ein sichtbarer Teil der Brotzeit sind" },
      { useCase: "Gästeplatte", amount: "80-100 g pro Person", note: "wenn zusätzlich Käse, Salami, Schinken und Brot bereitstehen" },
      { useCase: "Buffet", amount: "60-80 g pro Person", note: "bei mehreren kalten Komponenten lieber nachlegen statt überladen" }
    ],
    combinations: [
      "Klassisch: Oliven + getrocknete Tomaten + Käse",
      "Herzhaft: Paprika + Artischocken + Salami",
      "Leicht: Zucchini + Aubergine + Frischkäse"
    ],
    mistakes: [
      {
        mistake: "Zu viele ölhaltige Produkte direkt auf Brot oder Käse legen.",
        solution: "Antipasti abtropfen lassen und feuchte Komponenten in kleine Schalen geben."
      },
      {
        mistake: "Nur starke Geschmäcker wählen.",
        solution: "Eine milde Komponente ergänzen, zum Beispiel Käse, Brot, Zucchini oder Frischkäse."
      },
      {
        mistake: "Für Buffet alles auf einmal anrichten.",
        solution: "Kleine Portionen bereitstellen und Nachschub kühl oder getrennt lagern."
      },
      {
        mistake: "Antipasti als Hauptmenge für eine Brotzeit planen.",
        solution: "Bei Brotzeit tragen Salami, Käse oder Hausmacher Wurst die Sättigung; Antipasti begleiten."
      },
      {
        mistake: "Zu viele ähnliche Sorten kaufen.",
        solution: "Maximal 3-5 Sorten wählen und jede Sorte mit anderer Rolle planen: mild, würzig, säuerlich oder sättigend."
      },
      {
        mistake: "Antipasti ohne Brot oder Käse servieren.",
        solution: "Immer eine milde oder sättigende Ergänzung dazustellen, damit Öl, Salz und Säure ausgeglichen werden."
      }
    ],
    recommendation: {
      title: "Oliven, getrocknete Tomaten, Paprika und Artischocken",
      text: "Diese Kombination funktioniert in den meisten Fällen: Oliven bringen Würze, Tomaten Süße und Säure, Paprika Farbe und Artischocken eine mildere Gemüsekomponente. Für Brotzeit Brot und Käse ergänzen, für Gäste Salami oder Schinken dazustellen."
    },
    checklist: [
      "3-5 Sorten wählen, nicht mehr.",
      "Mild und würzig kombinieren.",
      "Brotzeit mit 80-120 g pro Person planen.",
      "Buffet mit 60-80 g pro Person planen und nachlegen.",
      "Immer mit Käse, Brot, Salami oder Schinken ergänzen."
    ],
    links: [
      { href: "/rezepte-und-wissen/antipasti-platte", label: "Antipasti-Platte planen", context: "Wenn Sie Gäste bewirten möchten:" },
      { href: "/kategorien/kaese", label: "Käse als milden Ausgleich wählen", context: "Wenn die Antipasti würzig oder ölig sind:" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami als herzhafte Ergänzung", context: "Für Brotzeit und kalte Platten:" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten dazustellen", context: "Wenn die Platte weniger rustikal wirken soll:" },
      { href: "/fuer-die-brotzeit", label: "Brotzeit mit Antipasti planen", context: "Für 2-4 Personen:" },
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet", context: "Wenn mehr als 8 Personen geplant sind:" }
    ]
  },
  kaese: {
    fit: [
      { occasion: "Brotzeit", recommendation: "Schnittfesten Käse mit Salami, Hausmacher Wurst und Brot kombinieren.", reason: "Er lässt sich einfach portionieren und passt zu herzhaften Begleitern." },
      { occasion: "Gäste", recommendation: "Milde und würzigere Käsesorten mischen.", reason: "So deckt die Platte unterschiedliche Vorlieben ab, ohne beliebig zu werden." },
      { occasion: "Buffet", recommendation: "Käse in gut greifbaren Stücken oder Scheiben anbieten.", reason: "Kleine Portionen sind leichter nachzulegen und bleiben übersichtlicher." },
      { occasion: "Vorrat", recommendation: "Käse nur passend zur Lagerung und zum geplanten Verbrauch kaufen.", reason: "Nicht jeder Käse ist als Vorratsprodukt sinnvoll; Produktangaben sind entscheidend." }
    ],
    amounts: [
      { useCase: "Brotzeit", amount: "80-120 g pro Person", note: "wenn Käse ein Hauptbestandteil ist" },
      { useCase: "Gästeplatte", amount: "50-80 g pro Person", note: "wenn zusätzlich Wurst, Schinken und Antipasti bereitstehen" },
      { useCase: "Buffet", amount: "40-60 g pro Person", note: "bei mehreren Buffet-Bausteinen" }
    ],
    combinations: [
      "Käse + Antipasti + Salami für Brotzeit und Gäste",
      "Käse + Schinken + Pasteten für eine feinere kalte Platte",
      "Käse + Brot + eingelegte Begleiter für einfache Buffets"
    ],
    mistakes: [
      "Nur eine Geschmacksrichtung wählen: alles mild oder alles kräftig.",
      "Zu große Stücke aufs Buffet legen, die schwer zu portionieren sind.",
      "Käse ohne passende Begleiter planen."
    ],
    recommendation: {
      title: "Eine milde und eine kräftigere Käsekomponente wählen",
      text: "Für Gäste und Brotzeit ist eine kleine Mischung meist besser als viele ähnliche Sorten. Danach mit Antipasti oder Salami abrunden."
    },
    links: [
      { href: "/rezepte-und-wissen/kaeseplatte-zusammenstellen", label: "Käseplatte zusammenstellen", context: "Für Mengen und Aufbau:" },
      { href: "/kategorien/antipasti", label: "Antipasti zu Käse", context: "Für mediterrane Begleiter:" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken & Pasteten ergänzen", context: "Für eine feinere Platte:" },
      { href: "/fuer-die-brotzeit", label: "Brotzeit planen", context: "Für einfache Alltagsauswahl:" }
    ]
  },
  "salami-dauerwurst": {
    decisionTitle: "Welche Salami passt zu welchem Zweck?",
    fit: [
      {
        occasion: "Brotzeit",
        recommendation: "Wählen Sie 2-3 Sorten: 1 milde Salami, 1 würzige Salami und bei Bedarf 1 kleine Dauerwurst.",
        reason: "Mild und würzig reicht für eine Brotzeit. Mehr Sorten wirken schnell unruhig und werden selten vollständig gegessen.",
        selection: ["milde Salami", "Paprikasalami oder würzige Salami", "kleine Dauerwurst", "Käse", "Brot"]
      },
      {
        occasion: "Gäste / Platte",
        recommendation: "Planen Sie 3-5 Sorten: mild, kräftig und eine Spezialität wie luftgetrocknete Salami.",
        reason: "Die Platte braucht erkennbare Unterschiede, nicht mehrere ähnlich gewürzte Scheiben.",
        selection: ["milde Salami", "kräftige Salami", "luftgetrocknete Spezialität", "Dauerwurst in kleinen Stücken", "Käse oder Antipasti"]
      },
      {
        occasion: "Buffet",
        recommendation: "Nutzen Sie 4-6 Sorten in kleinen Portionen und legen Sie nach.",
        reason: "Beim Buffet zählt Vielfalt statt Menge. Kleine Gruppen bleiben sauberer und lassen sich besser auffüllen.",
        selection: ["milde Salami", "Paprikasalami", "kräftige Dauerwurst", "luftgetrocknete Spezialität", "Käse", "Brot getrennt"]
      },
      {
        occasion: "Snack / unterwegs",
        recommendation: "Wählen Sie kleine, schnittfeste Dauerwurst-Varianten.",
        reason: "Dauerwurst ist durch Trocknung oder Räuchern länger haltbar und deshalb besser für unterwegs oder Vorrat geeignet als weichere Salami.",
        selection: ["kleine Dauerwurst", "Brot oder Cracker", "Senf", "Käsewürfel"]
      }
    ],
    comparison: {
      title: "Unterschied: Salami vs. Dauerwurst",
      items: [
        {
          title: "Salami",
          text: "Klassisch, aromatisch und je nach Sorte oft etwas weicher. Besser für Brotzeit, Platten und Gäste, wenn Geschmack und Schnittbild im Mittelpunkt stehen."
        },
        {
          title: "Dauerwurst",
          text: "Durch Trocknung oder Räuchern länger haltbar und meist schnittfest. Besser für unterwegs, Vorrat, Vereine und Situationen, in denen sie länger bereitliegen soll."
        }
      ],
      advice: "Wenn die Wurst sofort auf eine Platte kommt, starten Sie mit Salami. Wenn Lagerung, Transport oder Snack wichtig sind, wählen Sie Dauerwurst."
    },
    amounts: [
      { useCase: "Brotzeit", amount: "80-120 g pro Person", note: "wenn Salami oder Dauerwurst die wichtigste Wurstkomponente ist" },
      { useCase: "Gästeplatte", amount: "50-80 g pro Person", note: "wenn zusätzlich Käse, Antipasti, Schinken und Brot bereitstehen" },
      { useCase: "Buffet", amount: "40-80 g pro Person", note: "bei mehreren kalten Komponenten lieber kleiner schneiden und nachlegen" }
    ],
    amountTitle: "Wie viel Salami pro Person?",
    combinations: [
      "Klassisch: Salami + Käse + Brot",
      "Herzhaft: Dauerwurst + Paprika + Käse",
      "Snack: kleine Dauerwurst + Brot + Senf"
    ],
    combinationTitle: "Bewährte Kombinationen",
    mistakes: [
      {
        mistake: "Nur eine Sorte wählen.",
        solution: "Mindestens mild und kräftig kombinieren; für Gäste eine Spezialität ergänzen."
      },
      {
        mistake: "Zu starke Würzung kombinieren.",
        solution: "Eine milde Salami, Käse oder Brot als Ausgleich einplanen."
      },
      {
        mistake: "Falsche Mengen planen.",
        solution: "Für Brotzeit 60-100 g pro Person, für Buffet 40-80 g pro Person rechnen."
      },
      {
        mistake: "Keine Ergänzung bereitstellen.",
        solution: "Immer Brot, Käse, Senf oder Antipasti dazustellen, damit die Platte nicht zu salzig wirkt."
      },
      {
        mistake: "Zu viel Auswahl kaufen.",
        solution: "Bei Brotzeit reichen 2-3 Sorten, beim Buffet 4-6 Sorten in kleinen Portionen."
      }
    ],
    mistakesTitle: "Häufige Fehler bei Salami & Dauerwurst",
    recommendation: {
      title: "1 milde Salami, 1 kräftige Salami, 1 Dauerwurst",
      text: "Diese Auswahl deckt fast alle Situationen ab: mild für Brotzeit und Kinder, kräftig für Gäste und Platte, Dauerwurst für Snack, Vorrat oder unterwegs. Danach nur noch Käse, Brot oder Antipasti ergänzen."
    },
    recommendationLabel: "Unsere einfache Empfehlung",
    checklist: [
      "2-4 Sorten wählen, nicht mehr.",
      "Mild und kräftig mischen.",
      "Für Gäste eine Spezialität wie luftgetrocknete Salami ergänzen.",
      "Brotzeit mit 60-100 g pro Person planen.",
      "Mit Käse, Brot, Senf oder Antipasti ausgleichen."
    ],
    checklistTitle: "Schnell die richtige Auswahl treffen",
    links: [
      { href: "/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti", label: "Brotzeit mit Salami planen", context: "Für konkrete Kombinationen:" },
      { href: "/kategorien/kaese", label: "Käse als milden Ausgleich wählen", context: "Wenn Salami kräftig gewürzt ist:" },
      { href: "/kategorien/antipasti", label: "Antipasti ergänzen", context: "Für Säure und Gemüse auf der Platte:" },
      { href: "/fuer-die-brotzeit", label: "Feinkost für Brotzeit", context: "Für 2-4 Personen:" },
      { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet", context: "Wenn mehr als 6 Personen geplant sind:" }
    ]
  },
  "grill-saison": {
    decisionTitle: "So planen Sie Ihr Grill-Menü richtig",
    decisionIntro:
      "Starten Sie mit der Personenzahl, wählen Sie danach Grillgut, Antipasti, Käse, Beilagen und Brot. Erst wenn die Mengen stehen, entscheiden Sie, ob das Menü mediterran, klassisch oder leicht wirken soll.",
    fit: [
      {
        occasion: "1. Anzahl Personen bestimmen",
        recommendation: "Planen Sie anders für 2-4, 5-10 oder 10+ Personen.",
        reason: "Kleine Runden brauchen weniger Sorten. Bei größeren Runden zählt Struktur, damit nicht zu viel Ähnliches auf dem Tisch steht.",
        selection: ["2-4 Personen: kleines BBQ", "5-10 Personen: klassisches BBQ", "10+ Personen: großes BBQ mit Nachlegeportionen"]
      },
      {
        occasion: "2. Grillgut auswählen",
        recommendation: "Wählen Sie Fleisch, Antipasti, Käse, Beilagen und Brot getrennt aus.",
        reason: "So entsteht ein komplettes Grillmenü statt einer reinen Fleischliste.",
        selection: ["Fleisch", "Antipasti", "Käse", "Beilagen", "Brot"]
      },
      {
        occasion: "3. Mengen berechnen",
        recommendation: "Rechnen Sie Fleisch, Antipasti/Gemüse, Beilagen und Brot pro Person.",
        reason: "Bei vielen Beilagen brauchen Sie weniger Fleisch. Zu viele Sorten wirken schneller unruhig als zu kleine Mengen.",
        selection: ["Fleisch: 150-350 g", "Antipasti/Gemüse: 100-150 g", "Beilagen: 100-150 g", "Brot: 1/4 Baguette"]
      },
      {
        occasion: "4. Kombination festlegen",
        recommendation: "Entscheiden Sie sich für mediterran, klassisch oder leicht.",
        reason: "Eine klare Richtung verhindert, dass Fleisch, Käse, Antipasti und Beilagen beliebig nebeneinanderstehen.",
        selection: ["mediterran: Antipasti + Käse + Grillgemüse", "klassisch: Fleisch + Salami + Brot", "leicht: Gemüse + Käse + kleine Fleischanteile"]
      }
    ],
    comparison: {
      title: "Beispiel-Grillmenüs",
      items: [
        {
          title: "Kleines BBQ (2-4 Personen)",
          text: "2 Fleischsorten, 2 Antipasti, 1 Käse und Brot reichen meist aus. Mehr Sorten machen die Runde unruhig und erhöhen Reste."
        },
        {
          title: "Klassisches BBQ (5-10 Personen)",
          text: "3-4 Fleischsorten, 3-4 Antipasti, 2-3 Käse, Brot und einfache Beilagen geben genug Auswahl ohne Überladung."
        },
        {
          title: "Großes BBQ (10+ Personen)",
          text: "4-6 Fleischsorten, 5-6 Antipasti, 3-4 Käse und mehrere Beilagen in Nachlegeportionen planen."
        }
      ],
      advice: "Für größere Runden lieber klare Gruppen und Nachschub vorbereiten als alle Produkte gleichzeitig auf den Tisch stellen."
    },
    amounts: [
      { useCase: "Fleisch", amount: "150-350 g pro Person", note: "bei vielen Beilagen eher am unteren Ende planen" },
      { useCase: "Antipasti / Gemüse", amount: "100-150 g pro Person", note: "als Ausgleich zu Fleisch, Brot und würzigen Komponenten" },
      { useCase: "Beilagen", amount: "100-150 g pro Person", note: "für Salate, Gemüse oder einfache warme Beilagen" },
      { useCase: "Brot", amount: "1/4 Baguette pro Person", note: "bei viel Käse, Antipasti und Beilagen etwas weniger einplanen" }
    ],
    amountTitle: "Wie viel brauchen Sie pro Person?",
    combinations: [
      "Mediterran: Antipasti + Käse + Grillgemüse",
      "Klassisch: Fleisch + Salami + Brot",
      "Leicht: Gemüse + Käse + kleine Fleischanteile"
    ],
    combinationTitle: "Bewährte Grill-Kombinationen",
    mistakes: [
      {
        mistake: "Zu viele Produkte kaufen.",
        solution: "Wählen Sie 3-4 Kategorien und begrenzen Sie die Sorten innerhalb jeder Kategorie."
      },
      {
        mistake: "Falsche Mengen planen.",
        solution: "Fleisch bei vielen Beilagen reduzieren und Antipasti, Käse, Brot und Beilagen separat rechnen."
      },
      {
        mistake: "Keine Struktur auf dem Tisch.",
        solution: "Fleisch, Antipasti, Käse, Brot und Beilagen getrennt anrichten."
      },
      {
        mistake: "Nur Fleisch anbieten.",
        solution: "Antipasti, Gemüse, Käse oder Brot als Ausgleich einplanen."
      },
      {
        mistake: "Keine Vorbereitung einplanen.",
        solution: "Schalen, Brot, Käse und kalte Beilagen vor dem Grillen bereitstellen."
      }
    ],
    mistakesTitle: "Häufige Grill-Fehler",
    recommendation: {
      title: "3 Fleischsorten, 3 Antipasti, 2 Käse und Brot",
      text: "Diese Basis funktioniert für die meisten Grillabende: Fleisch trägt das Hauptgericht, Antipasti und Käse bringen Ausgleich, Brot macht die Runde satt. Bei vielen Beilagen reduzieren Sie die Fleischmenge."
    },
    recommendationLabel: "Unsere einfache Grill-Empfehlung",
    checklist: [
      "Personenzahl festlegen.",
      "3-4 Kategorien wählen: Fleisch, Antipasti, Käse, Beilagen oder Brot.",
      "Mengen pro Person berechnen.",
      "Mediterran, klassisch oder leicht als Richtung festlegen.",
      "Kalte Beilagen, Brot und Schalen vor dem Grillen bereitstellen."
    ],
    checklistTitle: "Grillen schnell planen",
    links: [
      { href: "https://worldofgourmet.de/Antipasti", label: "passende Antipasti für Ihr BBQ", context: "Für mediterrane Beilagen:" },
      { href: "https://worldofgourmet.de/Kaesespezialitaeten", label: "Käse für den Grill auswählen", context: "Für milden Ausgleich:" },
      { href: "https://worldofgourmet.de/Salami_1", label: "Salami & Dauerwurst als herzhafte Ergänzung", context: "Für klassische Grillplatten:" },
      { href: "/fuer-gaeste-und-buffet", label: "Buffet für Gäste planen", context: "Wenn mehrere Personen kommen:" },
      { href: "/fuer-die-brotzeit", label: "Brotzeit als Grillbegleiter planen", context: "Für kleinere Runden:" },
      { href: "/rezepte-und-wissen", label: "Ratgeber und Rezeptideen nutzen", context: "Für Vorbereitung und Einkauf:" }
    ]
  }
};

function getCategoryDecisionData(slug: string, categoryName: string): CategoryDecisionData {
  return (
    categoryDecisionData[slug] ?? {
      fit: [
        { occasion: "Brotzeit", recommendation: `${categoryName} nur dann einplanen, wenn die Produkte gut zu Brot, Käse oder Wurstwaren passen.`, reason: "Für Brotzeit zählt eine klare Kombination statt möglichst vieler Einzelprodukte." },
        { occasion: "Gäste", recommendation: `${categoryName} als gut vorbereitbaren Baustein für kalte Platten oder einfache Bewirtung nutzen.`, reason: "Gästeauswahl sollte schnell servierbar und leicht verständlich sein." },
        { occasion: "Buffet", recommendation: `${categoryName} in kleinen, gut portionierbaren Mengen bereitstellen.`, reason: "Nachlegen ist besser als überladene Platten." },
        { occasion: "Vorrat", recommendation: `Nur Produkte wählen, deren Lagerung und Verbrauch realistisch zum Haushalt passen.`, reason: "Vorrat lohnt sich nur, wenn Haltbarkeit, Packungsgröße und Einsatz klar sind." }
      ],
      amounts: [
        { useCase: "Brotzeit", amount: "60-120 g pro Person", note: "abhängig davon, ob die Kategorie Hauptbestandteil oder Ergänzung ist" },
        { useCase: "Gästeplatte", amount: "40-80 g pro Person", note: "bei mehreren kalten Komponenten" },
        { useCase: "Buffet", amount: "30-60 g pro Person", note: "bei breiter Auswahl und Nachlegeportionen" }
      ],
      combinations: [
        `${categoryName} + Antipasti + Käse für kalte Platten`,
        `${categoryName} + Brot + Salami oder Schinken für Brotzeit`,
        `${categoryName} + Vorratsprodukte für planbare Mahlzeiten`
      ],
      mistakes: [
        "Zu viele ähnliche Produkte kaufen.",
        "Packungsgröße nicht an Anlass und Personenzahl anpassen.",
        "Verbindliche Angaben zu Lagerung, Zutaten und Zubereitung nicht prüfen."
      ],
      recommendation: {
        title: "Mit einem klaren Hauptprodukt starten",
        text: `Wählen Sie zuerst ein Produkt aus ${categoryName}, das den Anlass trägt. Ergänzen Sie danach nur, was geschmacklich oder praktisch wirklich fehlt.`
      },
      links: [
        { href: "/rezepte-und-wissen", label: "Ratgeber zu Feinkost lesen", context: "Für Planung und Mengen:" },
        { href: "/fuer-gaeste-und-buffet", label: "Feinkost für Gäste & Buffet", context: "Für Bewirtung:" },
        { href: "/fuer-die-brotzeit", label: "Feinkost für Brotzeit", context: "Für einfache Kombinationen:" },
        { href: "/sortiment", label: "Weitere Kategorien vergleichen", context: "Wenn Sie noch unsicher sind:" }
      ]
    }
  );
}

function LinkedCopyText({
  copy,
  className = "text-sm leading-7 text-gourmet-muted"
}: {
  copy: LinkedCopy;
  className?: string;
}) {
  return (
    <p className={className}>
      {copy.before}
      <Link href={copy.href} className={foodLinkClass}>
        {copy.label}
      </Link>
      {copy.after}
    </p>
  );
}

function CategoryInternalLinkSection({
  linkData
}: {
  linkData: CategoryInternalLinkData;
}) {
  return (
    <SectionShell tone="ink" withLine>
      <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Kombinieren
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Passende Ergänzungen zur Auswahl
          </h2>
          <p className="mt-6 text-base leading-8 text-gourmet-muted">
            Diese Links führen zu Kategorien, die geschmacklich und praktisch
            zur aktuellen Auswahl passen.
          </p>
        </div>

        <div className="grid gap-4">
          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Im Text weiterführen
            </p>
            <div className="grid gap-3">
              {linkData.seoSentences.map((sentence) => (
                <LinkedCopyText key={`${sentence.href}-${sentence.label}`} copy={sentence} />
              ))}
            </div>
          </article>

          <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 sm:p-7">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Dazu passend
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {linkData.related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-ink p-5 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
                >
                  <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {item.category}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                    {item.text}
                  </p>
                  <span className="mt-5 inline-flex border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper">
                    {item.cta}
                  </span>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </div>
    </SectionShell>
  );
}

function CategoryConversionLinkBlock({
  linkData
}: {
  linkData: CategoryInternalLinkData;
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {linkData.conversionLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="inline-flex rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-muted transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

function AntipastiCategorySeoSection() {
  return (
    <SectionShell tone="charcoal">
      <div className="mx-auto grid max-w-5xl gap-10">
        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Antipasti – vielseitige Feinkost für jede Gelegenheit
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Antipasti sind ein fester Bestandteil der mediterranen Küche und
            stehen für Vielfalt, Geschmack und unkomplizierten Genuss. Sie
            eignen sich als Einstieg in ein Menü, als Ergänzung zu herzhaften
            Speisen oder als eigene Auswahl für Gäste, Buffet und Brotzeit.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Wenn Sie Antipasti online kaufen möchten, wählen Sie nicht nur nach
            Sorte, sondern nach Anlass: mildere Komponenten für Balance,
            würzige Spezialitäten für Intensität und unterschiedliche Texturen
            für eine abwechslungsreiche Feinkostplatte.
          </p>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Welche Antipasti passen zu welchem Anlass?
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Vorspeise
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Antipasti sind ideal als Einstieg in ein Menü. Leichte und
                ausgewogene Varianten sorgen für einen gelungenen Start, ohne
                zu sättigend zu wirken.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Gästeplatte
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Für Gäste ist Vielfalt entscheidend. Kombinieren Sie milde und
                würzige Antipasti, damit verschiedene Geschmäcker abgedeckt
                werden und die Platte abwechslungsreich bleibt.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für Buffet & Feiern
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Antipasti lassen sich gut vorbereiten und in Schalen oder
                kleinen Gruppen anrichten. Für größere Runden ist Nachlegen
                oft sinnvoller als eine überfüllte Platte.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für Snack & leichte Mahlzeiten
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Auch als schneller Snack oder leichte Mahlzeit funktionieren
                Antipasti gut. Besonders praktisch sind sie mit Brot, Käse oder
                weiteren herzhaften Feinkostprodukten.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Tipps zur Auswahl und Kombination
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Die Stärke von Antipasti liegt in ihrer Kombinierbarkeit. Für ein
            ausgewogenes Ergebnis empfiehlt sich eine Mischung aus milden
            Varianten für Balance, würzigen Komponenten für Intensität und
            verschiedenen Texturen für Abwechslung.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Besonders gut passen Antipasti zu frischem Brot oder Baguette,
            Käsevariationen,{" "}
            <Link href="/kategorien/salami-dauerwurst" className={foodLinkClass}>
              Salami & Dauerwurst
            </Link>
            ,{" "}
            <Link href="/kategorien/schinken-pasteten" className={foodLinkClass}>
              Schinken & Pasteten
            </Link>{" "}
            und{" "}
            <Link href="/kategorien/hausmacher-wurst" className={foodLinkClass}>
              Hausmacher Wurst
            </Link>
            . Für warme und kalte Runden können auch{" "}
            <Link href="/kategorien/grill-saison" className={foodLinkClass}>
              Grillwürste
            </Link>{" "}
            sinnvoll sein. Wer nach Anlass plant, findet passende Einstiege für{" "}
            <Link href="/fuer-die-brotzeit" className={foodLinkClass}>
              Brotzeit
            </Link>{" "}
            und{" "}
            <Link href="/fuer-gaeste-und-buffet" className={foodLinkClass}>
              Buffet
            </Link>
            .
          </p>
          <div className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Warum diese Auswahl hilft
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted md:grid-cols-2">
              <li>Ideal für Vorspeise, Gästeplatte und Buffet.</li>
              <li>Vielseitig kombinierbar mit anderen Feinkostprodukten.</li>
              <li>Auswahl für unterschiedliche Geschmäcker und Anlässe.</li>
              <li>Praktisch für schnelle Snacks oder besondere Platten.</li>
            </ul>
          </div>
        </section>
      </div>
    </SectionShell>
  );
}

function SalamiCategorySeoSection() {
  return (
    <SectionShell tone="charcoal">
      <div className="mx-auto grid max-w-5xl gap-10">
        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Salami & Dauerwurst – was den Unterschied macht
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Salami gehört zu den bekanntesten Wurstspezialitäten und ist ein
            Klassiker für viele Gelegenheiten. Typisch sind ihre würzige Note,
            die feste Konsistenz und die gute Haltbarkeit. Dauerwurst ist ein
            Oberbegriff für verschiedene haltbare Wurstsorten, die sich
            besonders gut für Vorrat und unterwegs eignen.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Wenn Sie Salami online kaufen wollen, haben Sie die Wahl zwischen
            milden Varianten für den Alltag und kräftig gewürzten Sorten für
            intensiven Geschmack. Dauerwurst bietet zusätzlich den Vorteil, dass
            sie flexibel einsetzbar ist: als Snack, für Ausflüge, als Vorrat
            oder als Bestandteil einer herzhaften Mahlzeit.
          </p>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Welche Salami passt zu welchem Anlass?
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Brotzeit
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Für die klassische Brotzeit eignen sich vor allem milde bis
                mittelwürzige Salami-Sorten. Sie lassen sich gut kombinieren
                und passen zu frischem Brot, Butter oder Senf.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Gästeplatte
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Für Gäste darf es abwechslungsreich sein: Kombinieren Sie
                verschiedene Sorten von mild bis kräftig. So entsteht Vielfalt,
                ohne dass die Platte beliebig wirkt.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für Buffet & Feiern
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Für größere Runden sind schnittfeste und aromatische Varianten
                sinnvoll. Sie lassen sich gut vorbereiten, portionieren und bei
                Bedarf sauber nachlegen.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für unterwegs & Vorrat
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Dauerwurst ist die praktische Wahl für unterwegs oder als
                Vorrat. Sie ist unkompliziert, schnell servierbar und eignet
                sich als Snack oder kleine herzhafte Mahlzeit.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Tipps zur Auswahl und Kombination
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Die richtige Auswahl hängt vor allem vom Einsatz ab. Wenn Sie auf
            Vielseitigkeit setzen, lohnt es sich, unterschiedliche
            Geschmacksrichtungen zu kombinieren: mild, würzig und kräftig.
            Besonders gut passt Salami zu frischem Brot oder Baguette,
            Käsevariationen, eingelegtem Gemüse, Senf und Dips.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Für eine abwechslungsreiche Platte ergänzen Sie Ihre Auswahl mit{" "}
            <Link href="/kategorien/antipasti" className={foodLinkClass}>
              Antipasti
            </Link>
            ,{" "}
            <Link href="/kategorien/schinken-pasteten" className={foodLinkClass}>
              Schinken
            </Link>{" "}
            oder{" "}
            <Link href="/kategorien/hausmacher-wurst" className={foodLinkClass}>
              Hausmacher Wurst
            </Link>
            . Für Grillabende führen die{" "}
            <Link href="/kategorien/grill-saison" className={foodLinkClass}>
              Grillwürste
            </Link>{" "}
            und die Grill-Saison weiter. Wer nach Anlass plant, findet passende
            Einstiege für{" "}
            <Link href="/fuer-die-brotzeit" className={foodLinkClass}>
              Brotzeit
            </Link>{" "}
            und{" "}
            <Link href="/fuer-gaeste-und-buffet" className={foodLinkClass}>
              Buffet
            </Link>
            .
          </p>
          <div className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Warum diese Auswahl hilft
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted md:grid-cols-2">
              <li>Ideal für Brotzeit, Buffet und Vorrat.</li>
              <li>Vielseitige Auswahl für unterschiedliche Geschmäcker.</li>
              <li>Schnell kombinierbar für Gästeplatten.</li>
              <li>Praktisch für unterwegs und spontane Mahlzeiten.</li>
            </ul>
          </div>
        </section>
      </div>
    </SectionShell>
  );
}

function SchinkenCategorySeoSection() {
  return (
    <SectionShell tone="charcoal">
      <div className="mx-auto grid max-w-5xl gap-10">
        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Schinken & Pasteten – Vielfalt für echten Genuss
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Schinken gehört zu den beliebten Feinkostprodukten für Brotzeit,
            kalte Platten und Gäste. Je nach Auswahl wirkt er mild, würzig oder
            kräftiger und lässt sich mit wenigen Begleitern schnell servieren.
            Pasteten ergänzen das Sortiment, weil sie eine andere Konsistenz
            und Geschmacksrichtung auf den Teller bringen.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Wenn Sie Schinken online kaufen wollen, können Sie verschiedene
            Varianten gezielt kombinieren: milden Schinken für Alltag und
            Brotzeit, aromatischere Sorten für Gäste und Pasteten als
            Abwechslung für Buffet oder Feinkostplatte.
          </p>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Welche Produkte passen zu welchem Anlass?
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Brotzeit
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Milde Schinkenvarianten eignen sich für den Alltag. Sie lassen
                sich gut mit Brot, Butter, Käse oder Senf kombinieren und
                bleiben auch bei einfacher Brotzeit gut verständlich.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für die Gästeplatte
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Für Gäste kommt es auf Abwechslung an. Kombinieren Sie milden
                und kräftigeren Schinken mit Pasteten, damit verschiedene
                Geschmacksrichtungen auf der Platte liegen.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für Buffet & Feiern
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Kräftigere Sorten sorgen für mehr Geschmack und bleiben auch in
                größeren Runden interessant. Pasteten bringen zusätzliche
                Vielfalt und lassen sich gut mit Brot oder Crackern servieren.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für Snack & kleine Mahlzeiten
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Schinken und Pasteten lassen sich schnell vorbereiten und
                eignen sich für einfache, herzhafte Snacks. Mit Brot, Käse oder
                Antipasti wird daraus eine kleine Mahlzeit.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-5">
          <h2 className="font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
            Tipps zur Auswahl und Kombination
          </h2>
          <p className="text-base leading-8 text-gourmet-muted">
            Die richtige Kombination macht den Unterschied: milder Schinken
            bringt Balance, kräftiger Schinken sorgt für Intensität und
            Pasteten schaffen Abwechslung. Besonders gut passen frisches Brot
            oder Baguette, Käsevariationen, Antipasti, eingelegtes Gemüse,
            Senf oder herzhafte Dips.
          </p>
          <p className="text-base leading-8 text-gourmet-muted">
            Für eine vollständige Platte kombinieren Sie Schinken mit{" "}
            <Link href="/kategorien/salami-dauerwurst" className={foodLinkClass}>
              Salami
            </Link>
            ,{" "}
            <Link href="/kategorien/antipasti" className={foodLinkClass}>
              Antipasti
            </Link>{" "}
            oder{" "}
            <Link href="/kategorien/hausmacher-wurst" className={foodLinkClass}>
              Hausmacher Wurst
            </Link>
            . Für warme und kalte Runden passen auch die{" "}
            <Link href="/kategorien/grill-saison" className={foodLinkClass}>
              Grillwürste
            </Link>{" "}
            aus der Grill-Saison. Wer nach Anlass plant, findet passende
            Einstiege für{" "}
            <Link href="/fuer-die-brotzeit" className={foodLinkClass}>
              Brotzeit
            </Link>{" "}
            und{" "}
            <Link href="/fuer-gaeste-und-buffet" className={foodLinkClass}>
              Buffet
            </Link>
            .
          </p>
          <div className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6">
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Warum diese Auswahl hilft
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted md:grid-cols-2">
              <li>Passend für Brotzeit, Buffet und Gäste.</li>
              <li>Vielseitig kombinierbar mit anderen Feinkostprodukten.</li>
              <li>Auswahl für unterschiedliche Geschmäcker und Anlässe.</li>
              <li>Praktisch für schnelle Snacks und besondere Platten.</li>
            </ul>
          </div>
        </section>
      </div>
    </SectionShell>
  );
}

export function generateStaticParams() {
  return categoryPages.map((category) => ({
    slug: category.slug
  }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category = getCategoryPage(params.slug);

  if (!category) {
    return {};
  }

  return createCategoryMetadata(category);
}

export default function CategoryLandingPage({ params }: CategoryPageProps) {
  const category = getCategoryPage(params.slug);

  if (!category) {
    notFound();
  }

  const relatedCategories = getRelatedCategoryPages(category.slug);
  const categoryGuide = getCategoryGuide(category.slug);
  const decisionData = getCategoryDecisionData(category.slug, category.name);
  const internalLinks = internalLinkData[category.slug];
  const seo = getCategorySeo(category);
  const isAntipastiCategory = category.slug === "antipasti";
  const isSalamiCategory = category.slug === "salami-dauerwurst";
  const isSchinkenCategory = category.slug === "schinken-pasteten";
  const hasShopCategoryCta = isAntipastiCategory || isSalamiCategory || isSchinkenCategory;
  const breadcrumbItems = [
    { name: "Startseite", href: "/" },
    { name: "Sortiment", href: "/sortiment" },
    { name: category.name, href: `/kategorien/${category.slug}` }
  ];
  const breadcrumbSchema = createBreadcrumbSchema(breadcrumbItems);
  const collectionSchema = createCategoryCollectionSchema(category, category.products);
  const relatedCategoryDescription =
    category.slug === "antipasti"
      ? "Nutzen Sie diese Kategorien, wenn Antipasti nicht allein tragen sollen: Käse für milde Balance, Salami für Sättigung, Grill-Saison für warme und kalte Runden."
      : category.slug === "grill-saison"
        ? "Nutzen Sie diese Kategorien, wenn der Grillabend mehr Struktur braucht: Antipasti und Käse als Ausgleich, Fertiggerichte oder Vorratsprodukte als Reserve."
        : `Nutzen Sie diese Kategorien, wenn ${category.name} nicht allein tragen soll und Sie die Auswahl nach Anlass, Menge oder Kombination ergänzen möchten.`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: category.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <PageHero
        eyebrow={category.eyebrow}
        title={category.title}
        description={seo.description}
        mediaLabel={seo.imageAlt}
        imageSrc={category.imageSrc}
        minHeight="compact"
        primaryCta={{
          href: category.shopHref,
          label: isAntipastiCategory
            ? "Antipasti entdecken"
            : isSalamiCategory
            ? "Jetzt Salami entdecken"
            : isSchinkenCategory
              ? "Schinken entdecken"
              : "Jetzt im Shop ansehen"
        }}
        secondaryCta={{
          href: hasShopCategoryCta ? "#auswahl" : "/sortiment",
          label: hasShopCategoryCta ? "Zur Auswahl" : "Weitere Kategorien"
        }}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <SectionShell tone="black" withLine>
        <div className="grid gap-6 lg:grid-cols-[0.62fr_1.38fr] lg:items-start">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
              Vertrauen
            </p>
            <h2 className="text-balance font-serif text-3xl leading-tight text-gourmet-paper sm:text-4xl">
              Warum diese {category.name}-Auswahl eingeordnet wird
            </h2>
            <p className="mt-5 text-sm leading-7 text-gourmet-muted">
              World of Gourmet zeigt Kategorien nicht als beliebige
              Produktliste, sondern ordnet sie nach Verwendung, Anlass und
              Einkaufssituation ein.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Fachlich kuratiert
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Die Auswahl folgt einem Fachhandels- und Großhandelsblick:
                verständliche Produkte, klare Verwendung und keine künstliche
                Sortimentsbreite.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Für echte Anlässe
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {category.name} wird für Alltag, Gäste, Buffet, Vorrat oder
                größere Runden eingeordnet, damit die Kategorie vor dem Kauf
                besser verständlich ist.
              </p>
            </article>
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6">
              <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                Fragen klären
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                Hintergrund zur Marke, häufige Fragen und Kontaktmöglichkeiten
                sind transparent verlinkt.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link
                  href="/warum"
                  className="border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                >
                  Warum World of Gourmet
                </Link>
                <Link
                  href="/faq"
                  className="border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                >
                  FAQ lesen
                </Link>
              </div>
            </article>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="ink" withLine>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div id="auswahl">
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Beispielauswahl
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              {category.introTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-gourmet-muted">
              {category.introText}
            </p>
            {internalLinks ? (
              <div className="mt-5 rounded-[8px] border border-[#8ba631]/45 bg-gourmet-black/35 px-4 py-3">
                <LinkedCopyText copy={internalLinks.intro} />
              </div>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3 text-sm leading-6">
              {relatedCategories.slice(0, 2).map((relatedCategory) => (
                <Link
                  key={relatedCategory.slug}
                  href={`/kategorien/${relatedCategory.slug}`}
                  className="border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                >
                  {getCategoryAnchorLabel(relatedCategory.slug)}
                </Link>
              ))}
              <Link
                href="/rezepte-und-wissen"
                className="border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
              >
                Rezeptideen und Warenkunde
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {category.products.map((product) => (
              <article
                key={product.name}
                className="flex min-h-72 flex-col justify-between rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
              >
                <div>
                  <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                    {category.name}
                  </p>
                  <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {product.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                    {product.description}
                  </p>
                </div>
                <CtaLink
                  href={`/produkte/${getProductSlug(category.slug, product.name)}`}
                  variant="secondary"
                  className="mt-7 w-full"
                >
                  {hasShopCategoryCta ? "Zur Auswahl" : "Produkt einordnen"}
                </CtaLink>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="black" withLine>
        <div className="grid gap-12">
          <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Entscheidungshilfe
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                {decisionData.decisionTitle ?? `Welche ${category.name} sollten Sie wählen?`}
              </h2>
              <p className="mt-6 text-base leading-8 text-gourmet-muted">
                {decisionData.decisionIntro ??
                  `Starten Sie mit der Personenzahl und der Rolle auf dem Tisch: Bei Brotzeit begleitet ${category.name} nur, bei Gästen bildet es den kalten Einstieg, beim Buffet muss es sauber nachlegbar bleiben.`}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {decisionData.fit.map((item) => (
                <article
                  key={item.occasion}
                  className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6"
                >
                  <p className="mb-3 text-xs font-semibold uppercase text-gourmet-copper">
                    {item.occasion}
                  </p>
                  <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                    {item.recommendation}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                    {item.reason}
                  </p>
                  {item.selection ? (
                    <ul className="mt-5 grid gap-2 text-sm leading-6 text-gourmet-bone">
                      {item.selection.map((selectionItem) => (
                        <li
                          key={selectionItem}
                          className="rounded-[8px] bg-gourmet-black/35 px-4 py-3"
                        >
                          {selectionItem}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          {decisionData.comparison ? (
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Einordnen
              </p>
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                {decisionData.comparison.title}
              </h3>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {decisionData.comparison.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-black/35 p-5"
                  >
                    <h4 className="font-serif text-2xl leading-tight text-gourmet-paper">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-[8px] bg-gourmet-black/35 px-4 py-3 text-sm leading-7 text-gourmet-muted">
                {decisionData.comparison.advice}
              </p>
            </article>
          ) : null}

          <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                {decisionData.recommendationLabel ?? "Unsere einfache Empfehlung"}
              </p>
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                {decisionData.recommendation.title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-gourmet-muted">
                {decisionData.recommendation.text}
              </p>
              <div className="mt-7">
                <CtaLink href={category.shopHref} variant="secondary">
                  {isAntipastiCategory
                    ? "Antipasti entdecken"
                    : isSalamiCategory
                    ? "Jetzt Salami entdecken"
                    : isSchinkenCategory
                      ? "Schinken entdecken"
                      : "Auswahl im Shop prüfen"}
                </CtaLink>
              </div>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                {decisionData.amountTitle ?? `Wie viel ${category.name} pro Person?`}
              </p>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {decisionData.amounts.map((amount) => (
                  <div
                    key={amount.useCase}
                    className="rounded-[8px] border border-[#8ba631]/45 bg-gourmet-black/35 p-4"
                  >
                    <h3 className="font-serif text-xl leading-tight text-gourmet-paper">
                      {amount.useCase}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-gourmet-copper">
                      {amount.amount}
                    </p>
                    <p className="mt-3 text-xs leading-6 text-gourmet-muted">
                      {amount.note}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-6 text-gourmet-muted">
                Die Mengen sind grobe Orientierung. Verbindlich sind Packungsgrößen,
                Produktdetails und Lagerhinweise im Shop.
              </p>
            </article>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                {decisionData.combinationTitle ?? "Typische Kombinationen"}
              </p>
              <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
                {decisionData.combinations.map((combination) => (
                  <li key={combination} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                    {combination}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                {decisionData.mistakesTitle ?? "Häufige Fehler beim Kauf"}
              </p>
              <ul className="grid gap-3 text-sm leading-7 text-gourmet-muted">
                {decisionData.mistakes.map((mistake) => (
                  <li
                    key={typeof mistake === "string" ? mistake : mistake.mistake}
                    className="rounded-[8px] bg-gourmet-black/35 px-4 py-3"
                  >
                    {typeof mistake === "string" ? (
                      mistake
                    ) : (
                      <>
                        <span className="font-semibold text-gourmet-paper">
                          {mistake.mistake}
                        </span>{" "}
                        {mistake.solution}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                Weiter planen
              </p>
              <div className="grid gap-3">
                {decisionData.links.map((link) => (
                  <p key={link.href} className="text-sm leading-7 text-gourmet-muted">
                    {link.context}{" "}
                    <Link
                      href={link.href}
                      className="border-b border-[#8ba631] font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                    >
                      {link.label}
                    </Link>
                  </p>
                ))}
              </div>
            </article>
          </div>

          {decisionData.checklist ? (
            <article className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
              <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                {decisionData.checklistTitle ?? "Schnelle Entscheidung"}
              </p>
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                Checkliste vor dem Kauf
              </h3>
              <ul className="mt-6 grid gap-3 text-sm leading-7 text-gourmet-muted md:grid-cols-2">
                {decisionData.checklist.map((item) => (
                  <li key={item} className="rounded-[8px] bg-gourmet-black/35 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>
      </SectionShell>

      {isAntipastiCategory ? (
        <AntipastiCategorySeoSection />
      ) : isSalamiCategory ? (
        <SalamiCategorySeoSection />
      ) : isSchinkenCategory ? (
        <SchinkenCategorySeoSection />
      ) : categoryGuide ? (
        <SectionShell tone="charcoal">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Orientierung
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                {category.name} fachlich einordnen
              </h2>
              <p className="mt-6 text-base leading-8 text-gourmet-muted">
                Diese Hinweise helfen bei Auswahl, Verwendung und Kombination
                der Kategorie. So wird aus der Produktgruppe eine
                nachvollziehbare Entscheidung für Einkauf, Anlass oder Vorrat.
              </p>
            </div>

            <div className="grid gap-4">
              <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 sm:p-7">
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {categoryGuide.audienceTitle}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {categoryGuide.audienceText}
                </p>
              </article>
              <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 sm:p-7">
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {categoryGuide.qualityTitle}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {categoryGuide.qualityText}
                </p>
              </article>
              <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black p-6 sm:p-7">
                <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                  {categoryGuide.usageTitle}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                  {categoryGuide.usageText}
                </p>
              </article>
              <div className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 sm:p-7">
                <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                  Weiterführende Inhalte
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/#empfehlungen"
                    className="inline-flex rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-muted transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                  >
                    Feinkost nach Anlass auswählen
                  </Link>
                  <Link
                    href="/rezepte-und-wissen"
                    className="inline-flex rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-muted transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                  >
                    Rezepte und Warenkunde zu Feinkost
                  </Link>
                  <Link
                    href="/faq"
                    className="inline-flex rounded-[8px] border border-[#8ba631]/75 px-4 py-3 text-sm font-semibold text-gourmet-muted transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
                  >
                    FAQ zu Einkauf und Vorrat
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SectionShell>
      ) : null}

      {internalLinks ? (
        <CategoryInternalLinkSection linkData={internalLinks} />
      ) : (
        <SectionShell tone="black" bordered>
          <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
            <SectionHeading
              eyebrow="Dazu kombinieren"
              title={`Weitere Feinkost-Kategorien zu ${category.name}`}
              description={relatedCategoryDescription}
              align="left"
            />

            <div className="grid gap-4 sm:grid-cols-3">
              {relatedCategories.map((relatedCategory) => (
                <Link
                  key={relatedCategory.slug}
                  href={`/kategorien/${relatedCategory.slug}`}
                  className="flex min-h-64 flex-col justify-between rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
                >
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase text-gourmet-copper">
                      {relatedCategory.eyebrow}
                    </p>
                    <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
                      {relatedCategory.name}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                      {relatedCategory.description}
                    </p>
                  </div>
                  <span className="mt-7 inline-flex w-fit border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper">
                    {getCategoryAnchorLabel(relatedCategory.slug)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </SectionShell>
      )}

      <SectionShell tone="black">
        <SectionHeading
          eyebrow="Fragen & Antworten"
          title={`Häufige Fragen zu ${category.name}`}
          description="Kurze Antworten helfen bei Auswahl, Verwendung und Einkauf."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-4">
          {internalLinks ? (
            <details className="group rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 transition duration-300 open:border-gourmet-copper/70 sm:p-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl leading-tight text-gourmet-paper">
                <span>{internalLinks.faq.question}</span>
                <span className="text-xl text-gourmet-copper transition duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-4">
                <LinkedCopyText copy={internalLinks.faq.answer} />
              </div>
            </details>
          ) : null}
          {category.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6 transition duration-300 open:border-gourmet-copper/70 sm:p-7"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl leading-tight text-gourmet-paper">
                <span>{faq.question}</span>
                <span className="text-xl text-gourmet-copper transition duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="charcoal">
        <div className="overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-black">
          <div className="grid lg:grid-cols-[0.64fr_0.36fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
                Jetzt einkaufen
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
                {category.name} im Onlineshop entdecken
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gourmet-muted">
                Wechseln Sie direkt zur passenden Kategorie und entdecken Sie
                aktuelle Artikel, Preise und Bestellmöglichkeiten.
              </p>
              <div className="mt-9">
                <CtaLink href={category.shopHref}>Zur Shop-Kategorie</CtaLink>
              </div>
              {internalLinks ? <CategoryConversionLinkBlock linkData={internalLinks} /> : null}
            </div>
            <div className="border-t border-[#8ba631]/70 bg-gourmet-ink p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <p className="text-sm uppercase text-gourmet-copper">
                World of Gourmet
              </p>
              <p className="mt-8 font-serif text-3xl leading-tight text-gourmet-paper">
                Spezialitäten für Alltag, Gäste, Vorrat und größere Runden.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
