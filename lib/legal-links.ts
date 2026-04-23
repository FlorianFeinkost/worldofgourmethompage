export type LegalLinkGroup = "Rechtliches" | "Bestellung & Service" | "Unternehmen";

export type LegalPageSection = {
  title: string;
  text: string;
};

export type LegalLink = {
  slug: string;
  title: string;
  description: string;
  href: string;
  group: LegalLinkGroup;
  intro: string;
  sections: LegalPageSection[];
};

export const legalLinks: LegalLink[] = [
  {
    slug: "impressum",
    title: "Impressum",
    description: "Anbieterkennzeichnung, Kontaktdaten und verantwortliche Angaben von World of Gourmet.",
    href: "/rechtliches/impressum",
    group: "Rechtliches",
    intro:
      "Hier finden Sie die Anbieterkennzeichnung sowie die grundlegenden Angaben zu World of Gourmet als Website und Ansprechpartner.",
    sections: [
      {
        title: "Anbieterkennzeichnung",
        text:
          "Diese Unterseite dient als zentrale Stelle fuer die gesetzlich erforderlichen Anbieterangaben rund um World of Gourmet und die zugehoerigen Inhalte dieser Website."
      },
      {
        title: "Kontakt und Verantwortung",
        text:
          "Fuer allgemeine Rueckfragen steht der Kontaktbereich unter FAQ zur Verfuegung. Dort werden allgemeine Anliegen zentral gebuendelt."
      }
    ]
  },
  {
    slug: "datenschutz",
    title: "Datenschutz",
    description: "Informationen zur Verarbeitung personenbezogener Daten und zu Datenschutz-Hinweisen auf der Website.",
    href: "/rechtliches/datenschutz",
    group: "Rechtliches",
    intro:
      "Diese Seite ordnet die Datenschutz-Hinweise fuer World of Gourmet und die Nutzung der Website in einer eigenen Unterseite.",
    sections: [
      {
        title: "Verarbeitung personenbezogener Daten",
        text:
          "Datenschutz betrifft insbesondere Kontaktformulare, technische Bereitstellung, Analyse der Website sowie alle Prozesse, in denen personenbezogene Daten verarbeitet werden."
      },
      {
        title: "Transparenz und Hinweise",
        text:
          "Die Seite ist dafuer gedacht, Datenschutz-Hinweise strukturiert und nachvollziehbar an einem Ort zu sammeln, statt Nutzer auf externe Rechtsseiten weiterzuleiten."
      }
    ]
  },
  {
    slug: "agb",
    title: "AGB",
    description: "Allgemeine Geschaeftsbedingungen fuer Nutzung, Bestellung und Vertragsverhaeltnisse.",
    href: "/rechtliches/agb",
    group: "Rechtliches",
    intro:
      "Die Allgemeinen Geschaeftsbedingungen werden hier als eigene Unterseite in die rechtliche Struktur von World of Gourmet eingebunden.",
    sections: [
      {
        title: "Vertragsgrundlagen",
        text:
          "AGB schaffen einen klaren Rahmen fuer Bestellung, Vertragsschluss, Zahlungsablauf und die Nutzung von Leistungen im Umfeld von World of Gourmet."
      },
      {
        title: "Einordnung",
        text:
          "Die Unterseite ist als zentrale AGB-Stelle innerhalb von Rechtliches gedacht, damit die Website nicht mehr auf externe Dokumente ausweichen muss."
      }
    ]
  },
  {
    slug: "widerrufsrecht",
    title: "Widerrufsrecht",
    description: "Hinweise zum Widerruf, zur Frist und zum Ablauf bei einem Widerruf.",
    href: "/rechtliches/widerrufsrecht",
    group: "Rechtliches",
    intro:
      "Hier wird das Widerrufsrecht als eigene Unterseite innerhalb des Bereichs Rechtliches gebuendelt.",
    sections: [
      {
        title: "Widerruf und Fristen",
        text:
          "Die Seite dient als klarer Einstiegspunkt fuer Informationen zu Widerrufsfrist, Vorgehensweise und Einordnung eines moeglichen Widerrufs."
      },
      {
        title: "Nutzerfuehrung",
        text:
          "So bleiben rechtliche Hinweise dort, wo Nutzer sie erwarten, statt sie auf externe Shop-Unterseiten verlagern zu muessen."
      }
    ]
  },
  {
    slug: "batteriegesetzhinweise",
    title: "Batteriegesetzhinweise",
    description: "Gesetzliche Hinweise zur Rueckgabe und Entsorgung von Batterien.",
    href: "/rechtliches/batteriegesetzhinweise",
    group: "Rechtliches",
    intro:
      "Gesetzliche Hinweise zur Rueckgabe und Entsorgung von Batterien werden hier in einer eigenen Unterseite vorgehalten.",
    sections: [
      {
        title: "Gesetzliche Pflichtinformationen",
        text:
          "Batteriegesetzhinweise gehoeren zu den gesetzlichen Informationspflichten und sollen auf der Website klar, ruhig und jederzeit erreichbar eingebunden sein."
      },
      {
        title: "Orientierung fuer Nutzer",
        text:
          "Die Unterseite ermoeglicht eine saubere Trennung zwischen Produktdarstellung, Service und gesetzlichen Pflichtangaben."
      }
    ]
  },
  {
    slug: "teilnahmebedingungen",
    title: "Teilnahmebedingungen",
    description: "Bedingungen fuer Aktionen, Gewinnspiele oder besondere Shop-Angebote.",
    href: "/rechtliches/teilnahmebedingungen",
    group: "Rechtliches",
    intro:
      "Wenn World of Gourmet Aktionen oder besondere Formate anbietet, werden die Teilnahmebedingungen hier eigenstaendig gesammelt.",
    sections: [
      {
        title: "Bedingungen fuer Aktionen",
        text:
          "Teilnahmebedingungen legen den Rahmen fuer Aktionen, Teilnahmevoraussetzungen, Laufzeiten und moegliche Ausschluesse fest."
      },
      {
        title: "Klare Dokumentation",
        text:
          "Mit einer internen Unterseite bleibt diese Information innerhalb der Website-Struktur und muss nicht mehr extern gepflegt verlinkt werden."
      }
    ]
  },
  {
    slug: "zahlungsmoeglichkeiten",
    title: "Zahlungsmoeglichkeiten",
    description: "Uebersicht der angebotenen Zahlungsarten und ihrer Einordnung.",
    href: "/rechtliches/zahlungsmoeglichkeiten",
    group: "Bestellung & Service",
    intro:
      "Die moeglichen Zahlungsarten werden hier als eigener Bestandteil von Rechtliches und Service gebuendelt.",
    sections: [
      {
        title: "Zahlungsarten im Ueberblick",
        text:
          "Die Seite schafft einen klaren Ort fuer Zahlungsarten und ordnet sie als Teil des Bestell- und Servicebereichs ein."
      },
      {
        title: "Service statt Shop-Sprung",
        text:
          "Nutzer koennen Zahlungsfragen direkt in der Website-Struktur auffinden, ohne auf externe Shop-Seiten gefuehrt zu werden."
      }
    ]
  },
  {
    slug: "versandinformationen",
    title: "Versandinformationen",
    description: "Informationen zu Versand, Lieferzeiten und Versandkosten.",
    href: "/rechtliches/versandinformationen",
    group: "Bestellung & Service",
    intro:
      "Versandinformationen gehoeren fuer Nutzer zu den wichtigsten Service-Themen und bekommen deshalb eine eigene Unterseite.",
    sections: [
      {
        title: "Versand und Lieferzeiten",
        text:
          "Hier werden Versandarten, Lieferzeiten und die allgemeine Einordnung von Versandkosten und Zustellung gebuendelt."
      },
      {
        title: "Klare Service-Struktur",
        text:
          "Die Informationen werden direkt in Rechtliches und Service verortet, damit die Website ohne externe Spruenge auskommt."
      }
    ]
  },
  {
    slug: "wir-ueber-uns",
    title: "Wir ueber uns",
    description: "Hintergrundinformationen zum Anbieter und zur Ausrichtung von World of Gourmet.",
    href: "/rechtliches/wir-ueber-uns",
    group: "Unternehmen",
    intro:
      "Diese Unterseite ergaenzt den rechtlichen Bereich um Hintergrundinformationen zum Unternehmen und zur Einordnung von World of Gourmet.",
    sections: [
      {
        title: "Einordnung des Anbieters",
        text:
          "Die Seite schafft Transparenz ueber Haltung, Herkunft und die Rolle von World of Gourmet innerhalb der Website- und Shop-Struktur."
      },
      {
        title: "Verbindung zu anderen Bereichen",
        text:
          "Zusammen mit FAQ, Rechtliches und Warum entsteht daraus eine ruhigere, in sich geschlossene Informationsarchitektur."
      }
    ]
  },
  {
    slug: "sitemap",
    title: "Sitemap",
    description: "Strukturuebersicht der Website mit den wichtigsten Bereichen von World of Gourmet.",
    href: "/rechtliches/sitemap",
    group: "Unternehmen",
    intro:
      "Die Sitemap dient als strukturierte Uebersicht ueber die zentralen Bereiche von World of Gourmet.",
    sections: [
      {
        title: "Seitenstruktur",
        text:
          "Die Sitemap hilft dabei, Hauptbereiche wie Sortiment, FAQ, Regional, Rezepte & Wissen und Rechtliches schnell zu erfassen."
      },
      {
        title: "Interne Orientierung",
        text:
          "Damit wird die Website als eigenes System verstaendlich, ohne Nutzer auf externe Strukturseiten zu verweisen."
      }
    ]
  }
];

export const legalGroups = ["Rechtliches", "Bestellung & Service", "Unternehmen"] as const;

export function getLegalLink(slug: string) {
  return legalLinks.find((link) => link.slug === slug);
}
