export type HubArticleLink = {
  href: string;
  label: string;
};

export type HubArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type HubArticleFaq = {
  question: string;
  answer: string;
};

export type HubArticle = {
  slug: string;
  priority: "P1" | "P2" | "P3";
  keyword: string;
  searchIntent: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
  relatedLinks: HubArticleLink[];
  sections: HubArticleSection[];
  faqs: HubArticleFaq[];
};

export const hubArticles: HubArticle[] = [
  {
    slug: "antipasti-platte",
    priority: "P1",
    keyword: "was gehört auf eine antipasti platte",
    searchIntent: "Informationale Planung für Gäste, Vorspeise und Buffet",
    title: "Was gehört auf eine gute Antipasti-Platte?",
    metaTitle: "Antipasti-Platte zusammenstellen | World of Gourmet",
    metaDescription:
      "Was gehört auf eine Antipasti-Platte? Mengen, Aufbau, Kombinationen und Einkaufsideen für Gäste, Buffet und mediterrane Brotzeit.",
    description:
      "Eine gute Antipasti-Platte lebt von Balance: eingelegtes Gemüse, Oliven, herzhafte Begleiter, Käse, Brot und eine Anordnung, die Gästen Orientierung gibt.",
    image: "/images/categories/antipasti.jpeg",
    imageAlt: "Antipasti-Platte mit mediterranen Spezialitäten für Gäste",
    ctaHref: "/kategorien/antipasti",
    ctaLabel: "Antipasti online kaufen",
    relatedLinks: [
      { href: "/kategorien/antipasti", label: "Antipasti online kaufen" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst für Platten" },
      { href: "/kategorien/kaese", label: "Käse für Buffet und Brotzeit" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken und Pasteten entdecken" }
    ],
    sections: [
      {
        heading: "Der Kern einer Antipasti-Platte",
        paragraphs: [
          "Eine Antipasti-Platte ist keine beliebige Sammlung kleiner Häppchen. Sie ist ein gut verständlicher Einstieg in ein Essen, eine unkomplizierte Lösung für Gäste oder ein mediterraner Mittelpunkt auf dem Buffet. Wichtig ist, dass verschiedene Texturen und Aromen zusammenkommen: etwas Mildes, etwas Würziges, etwas Säuerliches, etwas Cremiges und eine sättigende Begleitung wie Brot oder Grissini.",
          "Als Basis eignen sich eingelegte Gemüse, Oliven, getrocknete Tomaten, Artischocken, Paprika oder Zucchini. Sie bringen Farbe, Säure und Saftigkeit auf die Platte. Dazu passen herzhafte Komponenten wie Salami, Dauerwurst, Schinken oder kleine Pasteten. Wer die Platte als Vorspeise plant, hält die Portionen leichter. Für eine Brotzeit oder ein Buffet darf sie kräftiger und sättigender aufgebaut sein."
        ]
      },
      {
        heading: "So bauen Sie die Platte sinnvoll auf",
        paragraphs: [
          "Beginnen Sie mit den feuchten Komponenten. Oliven, Paprika oder andere marinierte Antipasti sollten gut abtropfen, damit Öl oder Marinade nicht über die ganze Platte läuft. Kleine Schalen helfen bei Oliven, eingelegten Paprika oder besonders aromatischen Zutaten. Danach werden Wurst, Käse und Schinken in Gruppen gelegt. Das wirkt ruhiger als eine komplett gemischte Fläche und macht es Gästen leichter, gezielt zuzugreifen.",
          "Eine gute Reihenfolge ist: Schalen und größere Elemente zuerst, dann Käse und Wurst, anschließend kleinere Antipasti, Brot und Garnitur. Brot sollte nicht direkt in öligen Zutaten liegen, sondern separat oder am Rand angeboten werden. So bleibt die Platte länger appetitlich, auch wenn sie auf einem Buffet steht."
        ]
      },
      {
        heading: "Mengen für Gäste, Buffet und Vorspeise",
        paragraphs: [
          "Für eine Vorspeise reichen oft 120 bis 180 Gramm gemischte Antipasti und Begleiter pro Person. Wenn die Platte Teil eines Buffets ist, planen Sie eher 180 bis 250 Gramm pro Person, abhängig davon, ob warme Speisen, Salate oder Käseplatten zusätzlich bereitstehen. Für eine Brotzeit ohne weiteres Hauptgericht darf die Menge höher liegen.",
          "Entscheidend ist nicht nur die Gesamtmenge, sondern die Verteilung. Eine sinnvolle Mischung besteht aus etwa einem Drittel Gemüse und Oliven, einem Drittel Wurst, Schinken oder Pastete und einem Drittel Käse, Brot und Ergänzungen. Diese Regel ist kein starres Rezept, aber sie verhindert, dass eine Platte nur aus schweren oder nur aus säuerlichen Komponenten besteht."
        ]
      },
      {
        heading: "Womit Antipasti gut kombiniert werden",
        paragraphs: [
          "Antipasti passen besonders gut zu schnittfester Salami, mildem bis würzigem Käse, feinem Schinken und einfachen Brotsorten. Für Gäste ist eine Kombination aus mediterranen und klassischen Komponenten oft am zugänglichsten: Oliven und Gemüse für Frische, Salami für Würze, Käse für Sättigung und Schinken oder Pastete für eine feinere Note.",
          "Wenn die Platte zu Wein, Bier oder alkoholfreien Aperitifs gereicht wird, sollte sie nicht zu salzig werden. Ergänzen Sie dann Brot, milde Käsewürfel oder eingelegte Gemüse mit weniger intensiver Marinade. Für ein Buffet kann eine Antipasti-Platte neben Suppen, Konserven oder Fertiggerichten stehen, wenn warme und kalte Speisen kombiniert werden sollen."
        ]
      },
      {
        heading: "Einkauf und Vorbereitung",
        paragraphs: [
          "Beim Einkauf lohnt sich eine klare Liste: zwei bis drei Antipasti-Komponenten, eine Wurst- oder Schinkenkomponente, ein Käse, Brot und eine kleine Ergänzung wie Oliven oder Cracker. Wer häufiger Gäste bewirtet, plant Antipasti frisch für den Anlass und hält für den Vorrat eher schnittfeste Wurst, Konserven oder Fertiggerichte bereit.",
          "Bereiten Sie die Platte nicht zu früh vollständig vor. Antipasti können abtropfen, Käse und Wurst lassen sich schneiden, Brot bleibt aber besser separat bis kurz vor dem Servieren. So wirkt die Platte frisch und nichts trocknet unnötig aus. Für größere Runden helfen mehrere kleinere Platten statt einer überladenen Fläche."
        ]
      }
    ],
    faqs: [
      {
        question: "Welche Antipasti dürfen auf einer Platte nicht fehlen?",
        answer:
          "Gut funktionieren Oliven, eingelegte Paprika, Artischocken, getrocknete Tomaten und ein herzhafter Begleiter wie Salami, Käse oder Schinken."
      },
      {
        question: "Wie viel Antipasti plant man pro Person?",
        answer:
          "Als Vorspeise reichen meist 120 bis 180 Gramm pro Person. Für Buffet oder Brotzeit sind 180 bis 250 Gramm sinnvoller."
      },
      {
        question: "Kann man eine Antipasti-Platte vorbereiten?",
        answer:
          "Ja. Antipasti können abtropfen und Wurst oder Käse geschnitten werden. Brot und empfindliche Komponenten sollten erst kurz vor dem Servieren dazukommen."
      }
    ]
  },
  {
    slug: "kaeseplatte-zusammenstellen",
    priority: "P1",
    keyword: "käseplatte zusammenstellen",
    searchIntent: "Informationale Anleitung mit Kauf- und Mengenbezug",
    title: "Käseplatte zusammenstellen: Reihenfolge, Menge, Kombinationen",
    metaTitle: "Käseplatte zusammenstellen | World of Gourmet",
    metaDescription:
      "Käseplatte zusammenstellen: Sorten, Reihenfolge, Mengen, Beilagen und Kombinationen für Brotzeit, Buffet und Gäste einfach planen.",
    description:
      "Eine Käseplatte wirkt am besten, wenn milde, würzige und cremige Komponenten in einer klaren Reihenfolge angeboten werden.",
    image: "/images/categories/käse.jpeg",
    imageAlt: "Käseplatte mit Käse, Brot und Feinkost-Begleitern",
    ctaHref: "/kategorien/kaese",
    ctaLabel: "Käse für Buffet und Brotzeit entdecken",
    relatedLinks: [
      { href: "/kategorien/kaese", label: "Käse online kaufen" },
      { href: "/kategorien/antipasti", label: "Antipasti als Käsebegleiter" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami zur Käseplatte" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken und Pasteten kombinieren" }
    ],
    sections: [
      {
        heading: "Was eine Käseplatte leisten soll",
        paragraphs: [
          "Eine Käseplatte kann Vorspeise, Brotzeit, Buffet-Baustein oder Abschluss eines Essens sein. Deshalb sollte sie nicht nur schön aussehen, sondern eine klare Funktion erfüllen. Für Gäste ist wichtig, dass die Auswahl verständlich bleibt: milde Sorten für den Einstieg, aromatische Sorten für mehr Tiefe und passende Begleiter, die den Käse nicht überdecken.",
          "Eine gute Platte braucht nicht zehn Sorten. Drei bis fünf Käse reichen oft aus, wenn sie bewusst gewählt sind. Sinnvoll ist eine Mischung aus mild, würzig, cremig und schnittfest. Dazu kommen Brot, Cracker, Antipasti, Salami, Schinken oder eine kleine süß-saure Ergänzung. So entsteht eine Platte, die als eigener Gang funktioniert oder ein Buffet ergänzt."
        ]
      },
      {
        heading: "Die richtige Reihenfolge",
        paragraphs: [
          "Beim Servieren hilft eine Reihenfolge von mild nach kräftig. Gäste können sich geschmacklich steigern, ohne dass ein sehr intensiver Käse den Eindruck der milderen Sorten überlagert. Auf der Platte kann diese Reihenfolge im Uhrzeigersinn aufgebaut werden: links oder vorne mild, dann halbfest und würziger, am Ende die kräftigste Komponente.",
          "Wenn Käse bereits geschnitten wird, sollten unterschiedliche Formen erkennbar bleiben. Würfel, Scheiben, kleine Dreiecke oder Stücke machen die Auswahl leichter zugänglich. Sehr weiche Käse bleiben besser als Stück mit Messer, damit die Platte nicht schnell unruhig wirkt. Käse sollte nicht eiskalt serviert werden; etwas Temperatur bringt Aroma und bessere Textur."
        ]
      },
      {
        heading: "Mengen realistisch planen",
        paragraphs: [
          "Als Teil eines Buffets reichen oft 60 bis 90 Gramm Käse pro Person. Wird die Käseplatte als Hauptbestandteil einer Brotzeit geplant, sind 120 bis 180 Gramm pro Person realistischer. Kommen zusätzlich Salami, Schinken, Antipasti, Brot und warme Speisen dazu, kann die Käsemenge entsprechend niedriger bleiben.",
          "Für vier Personen ist eine Platte mit rund 500 bis 700 Gramm Käse eine solide Orientierung, wenn sie mit weiteren Feinkost-Komponenten ergänzt wird. Für größere Runden lohnt es sich, Sorten zu wiederholen, statt immer neue Varianten zu ergänzen. Wiederholung sorgt für Ruhe und erleichtert das Nachlegen."
        ]
      },
      {
        heading: "Was zu Käse passt",
        paragraphs: [
          "Käse verträgt verschiedene Begleiter, aber nicht alles gleichzeitig. Antipasti bringen Säure und Gemüsearomen, Salami liefert Würze, Schinken eine feinere herzhafte Komponente. Brot sollte eher schlicht sein, damit der Käse im Mittelpunkt bleibt. Cracker, Baguette oder Bauernbrot funktionieren gut, wenn sie nicht zu stark gewürzt sind.",
          "Für eine herzhafte Brotzeit passen schnittfeste Käse, Salami und eingelegte Gemüse. Für ein Buffet wirken mildere Käse und klare Portionen oft besser, weil viele Gäste parallel verschiedene Speisen probieren. Wenn Pasteten oder Schinken ergänzt werden, sollte die Käseplatte nicht zu schwer werden. Ein Teil frischer oder eingelegter Begleiter hält die Auswahl ausgewogen."
        ]
      },
      {
        heading: "Typische Fehler vermeiden",
        paragraphs: [
          "Ein häufiger Fehler ist zu viel Vielfalt ohne Struktur. Wenn jede Sorte anders geschnitten, anders platziert und stark gemischt wird, wirkt die Platte schnell beliebig. Besser sind klare Gruppen, wenige wiedererkennbare Begleiter und eine ruhige Anordnung. Auch zu viel Dekoration kann stören, wenn sie den Zugriff erschwert.",
          "Achten Sie außerdem darauf, Käse nicht direkt neben sehr öligen Antipasti zu legen. Kleine Schalen verhindern, dass Marinaden in Brot oder Käse laufen. Wenn die Platte länger steht, planen Sie Nachschub in kleineren Mengen. So bleibt die Oberfläche frisch und die Auswahl appetitlich."
        ]
      }
    ],
    faqs: [
      {
        question: "Wie viele Sorten Käse braucht eine Käseplatte?",
        answer:
          "Drei bis fünf Sorten reichen meistens aus. Wichtiger als die Anzahl ist eine sinnvolle Mischung aus mild, würzig, cremig und schnittfest."
      },
      {
        question: "Wie viel Käse rechnet man pro Person?",
        answer:
          "Für ein Buffet sind 60 bis 90 Gramm sinnvoll. Als Hauptbestandteil einer Brotzeit können 120 bis 180 Gramm pro Person geplant werden."
      },
      {
        question: "Welche Feinkost passt zu Käse?",
        answer:
          "Gut passen Antipasti, Salami, Dauerwurst, Schinken, Pasteten, Brot und einfache Cracker. Wichtig ist eine klare Balance statt zu vieler starker Aromen."
      }
    ]
  },
  {
    slug: "feinkost-gaeste-buffet-einkaufsliste",
    priority: "P1",
    keyword: "feinkost für gäste und buffet",
    searchIntent: "Planung und Einkaufsliste für Gastgeber",
    title: "Feinkost für Gäste und Buffet: Einkaufsliste und Planung",
    metaTitle: "Feinkost für Gäste und Buffet | World of Gourmet",
    metaDescription:
      "Feinkost für Gäste und Buffet planen: Einkaufsliste, Mengen, kalte und warme Bausteine sowie passende Shop-Kategorien im Überblick.",
    description:
      "Ein gutes Buffet beginnt mit einer klaren Einkaufsliste: kalte Platten, warme Ergänzungen, Brot, Vorrat und Produkte, die sich stressarm vorbereiten lassen.",
    image: "/images/anwendungsbereiche/buffet.jpeg",
    imageAlt: "Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot",
    ctaHref: "/sortiment",
    ctaLabel: "Feinkost-Kategorien ansehen",
    relatedLinks: [
      { href: "/kategorien/antipasti", label: "Antipasti für Gäste" },
      { href: "/kategorien/kaese", label: "Käse für Buffet und Brotzeit" },
      { href: "/kategorien/schinken-pasteten", label: "Schinken und Pasteten für Platten" },
      { href: "/kategorien/fertiggerichte", label: "Fertiggerichte als warme Ergänzung" },
      { href: "/kategorien/grossgebinde", label: "Großgebinde für größere Runden" }
    ],
    sections: [
      {
        heading: "Buffetplanung beginnt beim Anlass",
        paragraphs: [
          "Feinkost für Gäste und Buffet sollte zum Anlass passen. Ein Gartenabend braucht andere Bausteine als eine Vereinsrunde, ein Geburtstag oder ein ruhiger Abend mit Freunden. Bevor die Einkaufsliste entsteht, lohnt sich eine einfache Frage: Soll das Buffet eine vollständige Mahlzeit ersetzen oder nur begleiten? Davon hängen Mengen, warme Speisen und die Auswahl der Kategorien ab.",
          "Für ein leichtes Buffet reichen Antipasti, Käse, Salami, Schinken, Pasteten, Brot und ein bis zwei einfache Beilagen. Wenn Gäste länger bleiben oder keine weitere Mahlzeit geplant ist, helfen warme Komponenten wie Fertiggerichte, Suppen oder Konserven. Sie geben Sicherheit, weil nicht alles frisch gekocht werden muss und trotzdem eine sättigende Option vorhanden ist."
        ]
      },
      {
        heading: "Die Grundliste für ein Feinkost-Buffet",
        paragraphs: [
          "Eine belastbare Einkaufsliste besteht aus fünf Gruppen: Antipasti und Gemüse, Wurst und Schinken, Käse, Brot und warme oder haltbare Ergänzungen. Dazu kommen kleine Begleiter wie Senf, Cracker, Gurken, Oliven oder einfache Salate. Wer diese Gruppen abdeckt, kann ein Buffet ohne viele Einzelentscheidungen zusammenstellen.",
          "Für vier bis sechs Personen kann die Liste so aussehen: zwei Antipasti-Varianten, eine Salami oder Dauerwurst, eine Schinken- oder Pastetenkomponente, zwei Käsevarianten, Brot oder Baguette und ein warmes Gericht als Reserve. Für größere Gruppen wird nicht zwangsläufig die Vielfalt erhöht, sondern vor allem die Menge. Wiederholbare Komponenten erleichtern das Nachlegen."
        ]
      },
      {
        heading: "Mengen mit Augenmaß berechnen",
        paragraphs: [
          "Wenn das Buffet eine Hauptmahlzeit ersetzt, sind 450 bis 650 Gramm Gesamtmenge pro Person ein realistischer Rahmen, inklusive Brot und warmen Speisen. Für einen begleitenden Empfang reichen oft 250 bis 350 Gramm. Die genaue Menge hängt davon ab, wie lange Gäste bleiben, ob Alkohol ausgeschenkt wird und ob es zusätzlich Dessert oder Salat gibt.",
          "Kalte Feinkost kann gut in Gruppen geplant werden: etwa 80 bis 120 Gramm Käse, 80 bis 140 Gramm Wurst oder Schinken, 100 bis 180 Gramm Antipasti und Gemüse sowie Brot nach Bedarf. Warme Fertiggerichte oder Suppen entlasten, wenn spontan mehr Hunger entsteht. Das ist besonders bei Familienfeiern, Vereinen und Gartenabenden praktisch."
        ]
      },
      {
        heading: "Kalte Platten und warme Ergänzungen kombinieren",
        paragraphs: [
          "Ein Buffet wirkt ausgewogen, wenn kalte und warme Komponenten nicht miteinander konkurrieren. Kalte Platten liefern Vielfalt, Farbe und einfache Zugänglichkeit. Warme Speisen geben Substanz und können in kleinen Schalen oder als Hauptoption angeboten werden. Fertiggerichte, Suppen und Konserven sind dafür sinnvoll, wenn sie zuverlässig und ohne lange Vorbereitung verfügbar sein sollen.",
          "Antipasti verbinden beide Welten gut, weil sie neben Käse und Salami ebenso funktionieren wie zu warmem Brot, Kartoffeln oder einfachen Gerichten. Schinken und Pasteten geben einer Platte eine feinere Note, während Hausmacher Wurst oder Salami eine rustikalere Brotzeit-Richtung setzen. Entscheidend ist, dass die Auswahl nicht zu viele Richtungen gleichzeitig verfolgt."
        ]
      },
      {
        heading: "Vorbereitung ohne Stress",
        paragraphs: [
          "Planen Sie das Buffet in Schichten. Haltbare Produkte können früh eingekauft werden. Einen Tag vorher lassen sich Platten, Schalen und Besteck prüfen. Am Tag selbst werden Antipasti abgetropft, Käse und Wurst geschnitten, Brot vorbereitet und warme Komponenten erst kurz vor dem Servieren erwärmt. Diese Reihenfolge verhindert Hektik.",
          "Für größere Runden sind Nachfüllplatten besser als eine sehr große Hauptplatte. So bleibt die Ware frischer, und Sie können steuern, was wirklich gebraucht wird. Wer regelmäßig Gäste bewirtet, profitiert von einem kleinen Vorrat aus Konserven, Fertiggerichten und schnittfesten Spezialitäten; Antipasti werden für die Platte gezielt ergänzt."
        ]
      }
    ],
    faqs: [
      {
        question: "Welche Feinkost eignet sich für ein Buffet?",
        answer:
          "Antipasti, Käse, Salami, Schinken, Pasteten, Brot und warme Ergänzungen wie Fertiggerichte oder Suppen sind besonders praktisch."
      },
      {
        question: "Wie viel Feinkost plant man pro Gast?",
        answer:
          "Als Hauptmahlzeit sind 450 bis 650 Gramm Gesamtmenge pro Person sinnvoll. Für einen kleinen Empfang reichen oft 250 bis 350 Gramm."
      },
      {
        question: "Was lässt sich gut vorbereiten?",
        answer:
          "Antipasti können abtropfen, Käse und Wurst geschnitten und Schalen bereitgestellt werden. Brot und warme Gerichte kommen besser kurz vor dem Servieren dazu."
      }
    ]
  },
  {
    slug: "feinkost-vorrat-anlegen",
    priority: "P1",
    keyword: "feinkost vorrat kaufen",
    searchIntent: "Informationale Vorratsplanung mit transaktionalem Anschluss",
    title: "Vorrat anlegen: Welche Feinkost-Spezialitäten sind sinnvoll?",
    metaTitle: "Feinkost-Vorrat sinnvoll anlegen | World of Gourmet",
    metaDescription:
      "Feinkost-Vorrat anlegen: Welche Spezialitäten für schnelle Mahlzeiten, Gäste und planbare Küche sinnvoll sind und worauf Sie achten sollten.",
    description:
      "Ein guter Feinkost-Vorrat besteht aus haltbaren Produkten, die wirklich verwendet werden: Suppen, Konserven, Fertiggerichte und schnittfeste Klassiker.",
    image: "/images/anwendungsbereiche/vorrat.jpeg",
    imageAlt: "Feinkost-Vorrat mit Konserven, Fertiggerichten und haltbaren Spezialitäten",
    ctaHref: "/kategorien/suppen-konserven",
    ctaLabel: "Suppen und Konserven für den Vorrat entdecken",
    relatedLinks: [
      { href: "/kategorien/suppen-konserven", label: "Suppen und Konserven für den Vorrat" },
      { href: "/kategorien/fertiggerichte", label: "Fertiggerichte online kaufen" },
      { href: "/kategorien/salami-dauerwurst", label: "Schnittfeste Wurst für Brotzeit und Vorrat" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst für Brotzeit und Vorrat" }
    ],
    sections: [
      {
        heading: "Ein Vorrat ist nur gut, wenn er genutzt wird",
        paragraphs: [
          "Feinkost auf Vorrat zu kaufen bedeutet nicht, möglichst viele Gläser, Dosen oder Spezialitäten zu sammeln. Sinnvoll ist ein Vorrat, wenn er regelmäßig hilft: bei wenig Zeit, spontanen Gästen, einer schnellen Brotzeit oder einer warmen Mahlzeit ohne großen Aufwand. Deshalb sollte die Auswahl zu den eigenen Gewohnheiten passen.",
          "Ein guter Vorrat enthält Produkte, die haltbar sind, sich einfach kombinieren lassen und nicht nur für einen einzigen Anlass funktionieren. Suppen und Konserven helfen bei schneller Küche. Fertiggerichte geben eine warme Grundlage. Salami oder Dauerwurst ergänzen Brotzeit und Buffet. Antipasti werden besser gezielt für Platte oder Gäste geplant."
        ]
      },
      {
        heading: "Die wichtigsten Vorratsgruppen",
        paragraphs: [
          "Für einen verlässlichen Feinkost-Vorrat sind drei Gruppen besonders sinnvoll. Erstens: Suppen und Konserven für schnelle Mahlzeiten. Zweitens: Fertiggerichte als warme Option, wenn Kochen gerade nicht passt. Drittens: haltbare Wurstwaren oder schnittfeste Spezialitäten für Brotzeit und kalte Platten.",
          "Diese Gruppen decken verschiedene Situationen ab. Wer nur Konserven lagert, hat zwar warme Reserven, aber wenig für Brotzeit oder Gäste. Wer Antipasti braucht, plant sie besser für den konkreten Anlass. Die Mischung entscheidet darüber, ob der Vorrat praktisch oder nur dekorativ ist."
        ]
      },
      {
        heading: "Worauf Sie beim Kauf achten sollten",
        paragraphs: [
          "Achten Sie auf Haltbarkeit, Portionsgröße, Lagerbedingungen und Kombinierbarkeit. Große Mengen lohnen sich nur, wenn sie realistisch verbraucht werden. Für kleine Haushalte sind mehrere flexible Produkte oft sinnvoller als ein sehr großes Gebinde. Für Vereine, Familien oder regelmäßige Gäste können Großgebinde dagegen praktisch sein.",
          "Auch die Verwendung sollte klar sein. Ein Fertiggericht, das zu Brot, Kartoffeln oder Salat passt, ist vielseitiger als ein Produkt, das nur in einer bestimmten Situation funktioniert. Antipasti, die als Vorspeise, Beilage und Plattenbaustein dienen, sind wertvoller als Spezialitäten, die selten geöffnet werden."
        ]
      },
      {
        heading: "Vorrat für Gäste und spontane Abende",
        paragraphs: [
          "Für Gäste reicht oft ein kleines System: eine haltbare Wurst, ein Käse oder eine Pastete, Brot und eine warme Reserve. Antipasti kommen dann als frische Plattenkomponente dazu. Wer häufiger einlädt, kann die Auswahl erweitern, sollte aber bei bewährten Bausteinen bleiben.",
          "Besonders hilfreich ist ein Vorrat, wenn er kalte und warme Speisen verbindet. Eine Suppe mit Brot, Käse oder Wurst wirkt vollständiger als eine einzelne Dose. Ein Fertiggericht mit Gemüsebeilage und Salat wird zu einer schnellen Mahlzeit. So entsteht Alltagstauglichkeit ohne komplizierte Planung."
        ]
      },
      {
        heading: "Ordnung und Rotation",
        paragraphs: [
          "Ein Vorrat braucht Übersicht. Stellen Sie neue Produkte nach hinten und ältere nach vorne. Prüfen Sie regelmäßig, welche Artikel wirklich genutzt werden. Wenn ein Produkt nie geöffnet wird, gehört es wahrscheinlich nicht in den Standardvorrat. Besser ist eine kleinere, rotierende Auswahl, die zu den eigenen Mahlzeiten passt.",
          "Notieren Sie drei Standardsituationen: schnelle Mahlzeit, Gästeplatte und Brotzeit. Für jede Situation sollten zwei bis drei Produkte vorhanden sein. Diese einfache Methode verhindert Überkauf und sorgt dafür, dass der Vorrat im Alltag tatsächlich entlastet."
        ]
      }
    ],
    faqs: [
      {
        question: "Welche Feinkost eignet sich besonders für den Vorrat?",
        answer:
          "Antipasti, Suppen, Konserven, Fertiggerichte und haltbare Wurstwaren sind sinnvoll, weil sie vielseitig und gut planbar sind."
      },
      {
        question: "Wie groß sollte ein Feinkost-Vorrat sein?",
        answer:
          "Das hängt vom Haushalt ab. Wichtig ist nicht die Menge, sondern dass Produkte regelmäßig genutzt und rechtzeitig rotiert werden."
      },
      {
        question: "Sind Großgebinde für den Vorrat sinnvoll?",
        answer:
          "Ja, wenn regelmäßig für mehrere Personen geplant wird. Für kleine Haushalte sind kleinere, vielseitige Einheiten oft praktischer."
      }
    ]
  },
  {
    slug: "schinken-pasteten-servieren",
    priority: "P1",
    keyword: "schinken und pasteten servieren",
    searchIntent: "Servier- und Kombinationsratgeber mit Shop-Bezug",
    title: "Schinken und Pasteten richtig servieren",
    metaTitle: "Schinken und Pasteten servieren | World of Gourmet",
    metaDescription:
      "Schinken und Pasteten richtig servieren: Temperatur, Schnitt, Beilagen, Plattenaufbau und Kombinationen für Gäste, Buffet und Vorspeise.",
    description:
      "Schinken und Pasteten bringen eine feinere Note auf kalte Platten. Richtig serviert wirken sie klar, zugänglich und nicht überladen.",
    image: "/images/categories/schinken.jpeg",
    imageAlt: "Schinken und Pasteten auf einer Feinkostplatte",
    ctaHref: "/kategorien/schinken-pasteten",
    ctaLabel: "Schinken und Pasteten entdecken",
    relatedLinks: [
      { href: "/kategorien/schinken-pasteten", label: "Schinken und Pasteten online kaufen" },
      { href: "/kategorien/kaese", label: "Käse als Begleiter" },
      { href: "/kategorien/antipasti", label: "Antipasti zur Vorspeise" },
      { href: "/kategorien/salami-dauerwurst", label: "Salami für rustikale Platten" }
    ],
    sections: [
      {
        heading: "Warum Schinken und Pasteten besondere Planung brauchen",
        paragraphs: [
          "Schinken und Pasteten wirken auf einer Platte oft feiner als klassische Brotzeitware. Genau deshalb sollten sie nicht wahllos zwischen Käse, Salami und Antipasti liegen. Sie brauchen etwas Platz, eine passende Temperatur und Begleiter, die ihren Geschmack unterstützen, ohne ihn zu überdecken.",
          "Schinken kann mild, würzig, gekocht oder roh sein. Pasteten bringen cremige, schnittfeste oder streichfähige Texturen ein. Zusammen eignen sie sich für Vorspeisen, kalte Buffets, Gästeplatten und besondere Brotzeiten. Entscheidend ist, ob sie als Mittelpunkt oder als Ergänzung gedacht sind."
        ]
      },
      {
        heading: "Temperatur und Schnitt",
        paragraphs: [
          "Schinken sollte nicht direkt eiskalt aus der Kühlung serviert werden. Etwas Temperatur verbessert Textur und Aroma. Gleichzeitig darf er nicht zu lange warm stehen. Planen Sie daher kleine Mengen auf der Platte und legen Sie bei Bedarf nach. Dünne Scheiben wirken eleganter, während etwas dickere Stücke für rustikalere Platten passen.",
          "Pasteten sollten so serviert werden, dass Gäste sie leicht nehmen können. Kleine Scheiben, Würfel oder ein sauber portioniertes Stück mit Messer funktionieren gut. Wenn Pastete streichfähig ist, gehören Brot oder Cracker direkt in die Nähe. Sehr feuchte oder ölige Antipasti sollten nicht unmittelbar daneben liegen."
        ]
      },
      {
        heading: "Beilagen, die passen",
        paragraphs: [
          "Zu Schinken und Pasteten passen Brot, milder Käse, Antipasti, eingelegte Gurken, Oliven oder einfache Salate. Die Begleiter sollten die Platte öffnen, nicht schwerer machen. Ein kräftiger Schinken braucht nicht zusätzlich viele sehr salzige Komponenten. Eine Pastete profitiert oft von etwas Säure, zum Beispiel durch eingelegtes Gemüse.",
          "Für ein Buffet ist eine klare Trennung hilfreich: Schinken und Pasteten in einem Bereich, Käse daneben, Antipasti in kleinen Schalen. So bleiben die Aromen erkennbar und die Platte sieht länger ordentlich aus. Brot sollte separat liegen, damit es nicht durchfeuchtet."
        ]
      },
      {
        heading: "Plattenaufbau für Gäste",
        paragraphs: [
          "Eine gute Schinken- und Pastetenplatte beginnt mit den empfindlichen Hauptkomponenten. Legen Sie Schinken locker, nicht gepresst. Pasteten können in kleinen Gruppen oder als zentraler Block mit Messer stehen. Danach kommen Käse, Antipasti und Brot hinzu. Wiederholen Sie lieber wenige Elemente, statt zu viele verschiedene Produkte auf einer Platte zu stapeln.",
          "Für Gäste ist Zugänglichkeit wichtiger als Dekoration. Jede Komponente sollte leicht erreichbar sein. Wenn die Platte auf einem Buffet steht, sind kleine Beschriftungen oder klare Bereiche hilfreich. Das gilt besonders, wenn Schinken, Pasteten, Salami und Käse gemeinsam angeboten werden."
        ]
      },
      {
        heading: "Einkauf und Anlass abstimmen",
        paragraphs: [
          "Für eine Vorspeise genügt eine kleine, feinere Auswahl. Für eine Brotzeit darf es herzhafter sein. Für ein Buffet sollten Schinken und Pasteten nicht die ganze Auswahl dominieren, sondern mit Käse, Antipasti, Salami und Brot zusammenarbeiten. So entsteht ein vollständiger Tisch statt einer einseitigen Platte.",
          "Beim Einkauf lohnt sich ein Blick auf Schnitt, Portionierung und Verwendung. Produkte, die sich sauber anrichten lassen, sind für Gäste besonders angenehm. Wenn mehrere Personen bedient werden, sollten die Mengen so gewählt sein, dass nachgelegt werden kann. Das hält die Platte frischer und vermeidet überladene Arrangements."
        ]
      }
    ],
    faqs: [
      {
        question: "Welche Beilagen passen zu Schinken und Pasteten?",
        answer:
          "Gut passen Brot, Cracker, milder Käse, Antipasti, eingelegte Gurken, Oliven und einfache Salate."
      },
      {
        question: "Sollte Schinken kalt serviert werden?",
        answer:
          "Schinken sollte kühl gelagert, aber nicht eiskalt serviert werden. Etwas Temperatur verbessert Aroma und Textur."
      },
      {
        question: "Wie präsentiert man Pasteten auf dem Buffet?",
        answer:
          "Pasteten funktionieren als kleine Scheiben, Würfel oder portioniertes Stück mit Messer. Brot oder Cracker sollten direkt erreichbar sein."
      }
    ]
  },
  {
    slug: "brotzeit-ideen-salami-kaese-antipasti",
    priority: "P1",
    keyword: "brotzeit ideen salami käse antipasti",
    searchIntent: "Ideen und praktische Kombinationen für Alltag und Gäste",
    title: "Brotzeit Ideen mit Salami, Käse und Antipasti",
    metaTitle: "Brotzeit Ideen mit Salami & Käse | World of Gourmet",
    metaDescription:
      "Brotzeit Ideen mit Salami, Käse und Antipasti: einfache Kombinationen, Mengen und passende Feinkost für Zuhause und Gäste.",
    description:
      "Eine gute Brotzeit braucht wenige, passende Komponenten: Salami, Käse, Antipasti, Brot und kleine Begleiter, die ohne großen Aufwand zusammenpassen.",
    image: "/images/anwendungsbereiche/brotzeit.jpeg",
    imageAlt: "Brotzeit mit Salami, Käse, Antipasti und Brot",
    ctaHref: "/kategorien/salami-dauerwurst",
    ctaLabel: "Salami & Dauerwurst für Brotzeit und Vorrat",
    relatedLinks: [
      { href: "/kategorien/salami-dauerwurst", label: "Salami & Dauerwurst für Brotzeit" },
      { href: "/kategorien/kaese", label: "Käse für Brotzeit und Platte" },
      { href: "/kategorien/antipasti", label: "Antipasti zur Brotzeit" },
      { href: "/kategorien/hausmacher-wurst", label: "Hausmacher Wurst für rustikale Platten" }
    ],
    sections: [
      {
        heading: "Brotzeit muss nicht kompliziert sein",
        paragraphs: [
          "Eine gute Brotzeit entsteht nicht durch möglichst viele Zutaten, sondern durch passende Bausteine. Salami, Käse, Antipasti, Brot und ein kleiner Begleiter wie Senf, Gurken oder Oliven reichen oft aus. Wichtig ist, dass die Auswahl zusammenpasst und jeder Bestandteil eine klare Aufgabe hat.",
          "Salami oder Dauerwurst bringt Würze und Sättigung. Käse sorgt für Milde, Cremigkeit oder zusätzliche Aromatik. Antipasti bringen Säure, Saftigkeit und Farbe. Brot verbindet alles. Wer diese Rollen versteht, kann aus wenigen Produkten viele Varianten bauen, ohne jedes Mal neu planen zu müssen."
        ]
      },
      {
        heading: "Drei einfache Brotzeit-Varianten",
        paragraphs: [
          "Für eine klassische Brotzeit kombinieren Sie Salami, Käse, Bauernbrot, Gurken und Senf. Diese Variante ist kräftig, unkompliziert und passt gut zu Zuhause, Verein oder Abendessen ohne Kochen. Für eine mediterrane Brotzeit ergänzen Sie Antipasti, Oliven, helles Brot und milden Käse. Das wirkt leichter und eignet sich gut für Gäste.",
          "Eine feinere Brotzeit entsteht mit Schinken oder Pastete, Käse, Antipasti und kleinen Brotscheiben. Sie passt, wenn die Brotzeit eher wie eine kleine Platte wirken soll. Alle drei Varianten können mit denselben Grundprodukten geplant werden. Nur Gewichtung und Begleiter ändern sich."
        ]
      },
      {
        heading: "Mengen für Alltag und Gäste",
        paragraphs: [
          "Für eine einfache Brotzeit zu Hause reichen oft 80 bis 120 Gramm Wurst oder Käse pro Person plus Brot und kleine Begleiter. Wenn die Brotzeit eine vollständige Mahlzeit ersetzt, können 200 bis 300 Gramm Feinkost und Brot pro Person realistisch sein. Für Gäste ist eine etwas größere Auswahl sinnvoll, aber nicht zwingend mehr Sorten.",
          "Bei vier Personen kann eine Platte aus einer Salami, zwei Käsekomponenten, Antipasti und Brot völlig ausreichend sein. Wenn zusätzlich Hausmacher Wurst, Schinken oder Pastete angeboten werden, reduzieren Sie die einzelnen Mengen. So bleibt die Brotzeit ausgewogen und wird nicht zu schwer."
        ]
      },
      {
        heading: "Brotzeit als Vorratslösung",
        paragraphs: [
          "Viele Brotzeit-Komponenten eignen sich gut für den Vorrat. Schnittfeste Salami, Dauerwurst und haltbare Begleiter helfen, wenn spontan Gäste kommen oder abends schnell etwas auf den Tisch soll. Käse, frisches Brot und Antipasti ergänzen die Auswahl je nach Anlass.",
          "Damit der Vorrat nicht beliebig wird, lohnt sich eine kleine Standardliste: eine würzige Wurst, eine milde Käsekomponente, ein haltbarer Begleiter und Brot oder Cracker. Antipasti werden dann gezielt für die Platte oder den Gästeabend ergänzt."
        ]
      },
      {
        heading: "Anrichten ohne Aufwand",
        paragraphs: [
          "Eine Brotzeit wirkt sofort besser, wenn die Komponenten in Gruppen liegen. Salami nicht wild verteilen, sondern locker in Reihen oder kleinen Stapeln anrichten. Käse in Stücke oder Scheiben schneiden, Antipasti in Schalen geben und Brot separat anbieten. So bleibt alles zugänglich und die Platte trocknet weniger aus.",
          "Für Gäste sind kleine Platten oft besser als eine große. Sie lassen sich leichter nachlegen und bleiben frischer. Für den Alltag genügt ein Brett mit klaren Bereichen. Entscheidend ist, dass die Brotzeit schnell auf dem Tisch steht und trotzdem bewusst zusammengestellt wirkt."
        ]
      }
    ],
    faqs: [
      {
        question: "Was gehört zu einer einfachen Brotzeit?",
        answer:
          "Salami oder Wurst, Käse, Brot, Antipasti oder Gurken und ein kleiner Begleiter wie Senf reichen für eine gute Basis."
      },
      {
        question: "Welche Salami passt zur Brotzeit?",
        answer:
          "Schnittfeste Salami oder Dauerwurst passt gut, weil sie sich einfach portionieren lässt und zu Käse, Brot und Antipasti funktioniert."
      },
      {
        question: "Kann man Brotzeit-Produkte auf Vorrat kaufen?",
        answer:
          "Ja. Besonders geeignet sind Dauerwurst, Konserven und Cracker. Käse, frisches Brot und Antipasti ergänzen die Brotzeit kurzfristig für den konkreten Anlass."
      }
    ]
  }
];

export const hubArticleIdeas = [
  {
    priority: "P1",
    keyword: "was gehört auf eine antipasti platte",
    intent: "Anleitung und Einkaufsvorbereitung",
    targetUrl: "/rezepte-und-wissen/antipasti-platte"
  },
  {
    priority: "P1",
    keyword: "käseplatte zusammenstellen",
    intent: "Mengen, Reihenfolge und Kombinationen",
    targetUrl: "/rezepte-und-wissen/kaeseplatte-zusammenstellen"
  },
  {
    priority: "P1",
    keyword: "feinkost für gäste und buffet",
    intent: "Buffetplanung und Einkaufsliste",
    targetUrl: "/rezepte-und-wissen/feinkost-gaeste-buffet-einkaufsliste"
  },
  {
    priority: "P1",
    keyword: "feinkost vorrat kaufen",
    intent: "Vorratsplanung mit Kaufbezug",
    targetUrl: "/rezepte-und-wissen/feinkost-vorrat-anlegen"
  },
  {
    priority: "P1",
    keyword: "schinken und pasteten servieren",
    intent: "Servier- und Kombinationsberatung",
    targetUrl: "/rezepte-und-wissen/schinken-pasteten-servieren"
  },
  {
    priority: "P1",
    keyword: "brotzeit ideen salami käse antipasti",
    intent: "Ideen für Alltag und Gäste",
    targetUrl: "/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti"
  },
  {
    priority: "P2",
    keyword: "feinkostplatte planen",
    intent: "Kalte Platte für Gäste planen",
    targetUrl: "/rezepte-und-wissen/feinkostplatte-planen"
  },
  {
    priority: "P2",
    keyword: "grillbuffet beilagen feinkost",
    intent: "Grillabend und Buffet kombinieren",
    targetUrl: "/rezepte-und-wissen/grillbuffet-feinkost-beilagen"
  },
  {
    priority: "P2",
    keyword: "suppen und konserven vorrat",
    intent: "Vorratsküche und schnelle Mahlzeiten",
    targetUrl: "/rezepte-und-wissen/suppen-konserven-vorrat"
  },
  {
    priority: "P2",
    keyword: "großgebinde für vereine planen",
    intent: "Mengenplanung für Vereine und Gruppen",
    targetUrl: "/rezepte-und-wissen/grossgebinde-vereine-planen"
  },
  {
    priority: "P3",
    keyword: "antipasti und käse kombinieren",
    intent: "Kombinationsratgeber",
    targetUrl: "/rezepte-und-wissen/antipasti-kaese-kombinieren"
  },
  {
    priority: "P3",
    keyword: "fertiggerichte hochwertig servieren",
    intent: "Praktische Servierideen",
    targetUrl: "/rezepte-und-wissen/fertiggerichte-servieren"
  }
];

export function getHubArticle(slug: string) {
  return hubArticles.find((article) => article.slug === slug);
}
