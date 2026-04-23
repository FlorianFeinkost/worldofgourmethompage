export type TrustArgument = {
  title: string;
  description: string;
};

export type Audience = {
  title: string;
  description: string;
};

export type DifferencePoint = {
  not: string;
  instead: string;
};

export type SelectionStep = {
  title: string;
  description: string;
};

export type ServiceSignal = {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
};

export const rolePoints = [
  "World of Gourmet macht eine bewusst ausgewählte Produktlinie aus dem Lebensmittel-Fachhandelsumfeld direkt für Endkunden zugänglich.",
  "Die Auswahl entsteht aus einem Fachhandels- und Großhandelsblick: erklärbare Produkte, bewährte Klassiker und Artikel, hinter denen wir fachlich stehen.",
  "Der Shop ist bewusst fokussiert. Breite um jeden Preis ist nicht das Ziel; eine nachvollziehbare Auswahl schon."
];

export const limitationPoints = [
  {
    title: "Auswahl mit Grund",
    description:
      "Online zeigen wir nicht beliebig viele Artikel, sondern eine kuratierte Auswahl aus dem Großhandelsumfeld. Jedes Produkt soll erklärbar und sinnvoll einsetzbar sein."
  },
  {
    title: "Fachhandelsblick",
    description:
      "Unsere Stärke liegt nicht in lauten Trends, sondern in Erfahrung mit Lebensmitteln, Sortimenten und Einkaufsanlässen für Haushalt, Vorrat, Buffet und größere Runden."
  },
  {
    title: "Ruhig erklärt",
    description:
      "Wir erklären Produkte sachlich und bodenständig. Keine künstliche Verknappung, keine überzogenen Versprechen, keine Auswahl ohne Begründung."
  }
];

export const trustArguments: TrustArgument[] = [
  {
    title: "Direkter Zugang",
    description:
      "World of Gourmet ist kein losgelöstes Online-Start-up, sondern der Endkundenzugang eines Lebensmittel-Großhändlers."
  },
  {
    title: "Bewusst begrenzt",
    description:
      "Das Sortiment bleibt überschaubar. Wir nehmen lieber weniger Produkte auf, wenn sie fachlich besser zur Linie passen."
  },
  {
    title: "Erklärbare Ware",
    description:
      "Im Fokus stehen Klassiker, handwerklich geprägte Artikel und Produkte, deren Verwendung nachvollziehbar ist."
  },
  {
    title: "Sachliche Beratung",
    description:
      "Unsere Inhalte sollen beim Einordnen helfen: wozu ein Produkt passt, für wen es sinnvoll ist und wie es sich kombinieren lässt."
  }
];

export const audiences: Audience[] = [
  {
    title: "Bewusste Haushalte",
    description:
      "Für Menschen, die Lebensmittel bewusst einkaufen und Qualität nachvollziehen möchten."
  },
  {
    title: "Fachhandelsnahe Kunden",
    description:
      "Für Haushalte, die sonst beim Metzger, im Fachhandel oder bei vertrauten Lebensmittelanbietern kaufen würden."
  },
  {
    title: "Gastgeber und Planer",
    description:
      "Für Brotzeit, Buffet, Gartenabend, Vorrat und Runden, bei denen Einkauf planbar und verlässlich sein soll."
  },
  {
    title: "Keine Schnäppchenjagd",
    description:
      "Nicht für reine Preisvergleiche oder Impulskäufe, sondern für Kunden, die eine ruhige, fachlich begründete Auswahl suchen."
  }
];

export const differencePoints: DifferencePoint[] = [
  {
    not: "möglichst viel Sortiment",
    instead: "bewusst ausgewählte Produkte"
  },
  {
    not: "laute Trendversprechen",
    instead: "ruhige Erklärung und Einordnung"
  },
  {
    not: "beliebige Online-Auswahl",
    instead: "Fachhandelsblick aus dem Großhandel"
  },
  {
    not: "kaufen ohne Kontext",
    instead: "verstehen, wofür ein Produkt passt"
  }
];

export const selectionSteps: SelectionStep[] = [
  {
    title: "Verwendung vor Menge",
    description:
      "Ein Produkt wird nicht nur nach Kategorie betrachtet, sondern danach, ob es im Alltag, für Gäste, Buffet, Vorrat oder größere Runden nachvollziehbar eingesetzt werden kann."
  },
  {
    title: "Sortiment mit fachlicher Linie",
    description:
      "Die Auswahl soll verständlich bleiben. Deshalb werden Kategorien erklärt, Kombinationen vorgeschlagen und Artikel nicht nur als anonyme Einzelprodukte gezeigt."
  },
  {
    title: "Ehrliche Einordnung",
    description:
      "World of Gourmet vermeidet künstliche Superlative. Wo Herkunfts-, Liefer- oder Produktdetails nicht vollständig auf dieser Seite abgebildet sind, verweisen wir auf den Shop und die dortigen Angaben."
  }
];

export const serviceSignals: ServiceSignal[] = [
  {
    title: "Rechtliche Anbieterangaben",
    description:
      "Impressum, Datenschutz und Kontakt liegen im angebundenen Onlineshop. So bleiben die verbindlichen Angaben dort, wo auch Bestellung und Kundenservice stattfinden.",
    href: "/rechtliches/impressum",
    linkLabel: "Impressum öffnen"
  },
  {
    title: "Fragen vor dem Einkauf",
    description:
      "Wer vor der Bestellung Fragen zu Sortiment, Verwendung oder Einkauf hat, nutzt den Kontaktbereich des Shops. Die redaktionellen Seiten helfen zusätzlich bei der ersten Orientierung.",
    href: "/faq/kontakt",
    linkLabel: "Allgemeine Anfrage"
  },
  {
    title: "Service- und Lieferhinweise",
    description:
      "Verbindliche Informationen zu Bestellung, Lieferung und Preisen werden im Shop gepflegt. Diese Seite ordnet die Auswahl ein und führt bewusst dorthin weiter."
  }
];
