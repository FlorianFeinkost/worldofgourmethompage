# Internal-Linking-Konzept für World of Gourmet

## Ziel

Die interne Verlinkung soll wichtige Kategorie-Landingpages stärken, Informationsseiten mit transaktionalen Seiten verbinden und klare Themencluster für Feinkost, Vorrat, Gäste/Buffet und größere Mengen aufbauen.

## Hub-Seiten

| Hub | Aufgabe im Linkkonzept | Wichtige Zielseiten |
| --- | --- | --- |
| Startseite | Einstieg in Sortiment, Einkaufsanlässe und Kernkategorien | Antipasti, Salami & Dauerwurst, Käse, Schinken & Pasteten, Fertiggerichte, Suppen & Konserven, Rezepte & Wissen, FAQ |
| Sortiment | Transaktionaler Hub für Produktbereiche | Alle Kategorie-Landingpages |
| Einkaufsanlässe | Bedarfshub für Nutzerintentionen | Brotzeit, Gäste & Buffet, Vorrat, Vereine & Gastronomie, besondere Spezialitäten |
| Rezepte & Wissen | Informationshub mit Übergang zu Kategorien | Antipasti, Salami & Dauerwurst, Fertiggerichte, Schinken & Pasteten, Grill-Saison, Großgebinde |
| FAQ | Vertrauens- und Entscheidungs-Hub | Kategorie-Landingpages und grundlegende Einkaufsfragen |
| Kategorie-Seiten | Transaktionale Landingpages und Clusterknoten | Verwandte Kategorien, Rezepte & Wissen, FAQ |

## Unterstützende Seiten und Module

| Bereich | Rolle |
| --- | --- |
| Header | Globale Navigation zu Sortiment, Kategorien, Einkaufsanlässen, Rezepte & Wissen, Warum und FAQ |
| Footer | Stärkt alle Kategorie-Landingpages mit internen Links statt externen Shop-Links |
| Startseiten-SEO-Intro | Kontextuelle Textlinks zu Kernkategorien und Informationsseiten |
| Kategorie-Intro | Kontextuelle Links zu zwei verwandten Kategorien plus Rezepte & Wissen |
| Kategorie-Modul „Passt gut dazu“ | Thematisch verwandte Kategorie-Links mit sprechenden Anchors |
| Rezepte & Wissen | Ratgeber- und Rezeptkarten führen zu passenden Kategorie-Landingpages |
| FAQ | Jede Kategorie-Frage führt zur passenden Kategorie-Landingpage |

## Neu gesetzte oder verbesserte Links

| Quelle | Ziel | Anchor-Text |
| --- | --- | --- |
| Startseite Kategoriegrid | `/kategorien/antipasti` | Antipasti online kaufen |
| Startseite Kategoriegrid | `/kategorien/salami-dauerwurst` | Salami & Dauerwurst für Brotzeit und Vorrat |
| Startseite Kategoriegrid | `/kategorien/kaese` | Käse für Buffet und Brotzeit |
| Startseite Kategoriegrid | `/kategorien/fertiggerichte` | Fertiggerichte online kaufen |
| Startseite Einkaufsanlässe | `/kategorien/antipasti` | Feinkost für Gäste und Buffet |
| Startseite Einkaufsanlässe | `/kategorien/fertiggerichte` | Vorratsprodukte online kaufen |
| Startseite Einkaufsanlässe | `/kategorien/grossgebinde` | Feinkost für Vereine und Gastronomie |
| Kategorien Intro | verwandte Kategorie 1 | Kategoriebezogener sprechender Anchor |
| Kategorien Intro | verwandte Kategorie 2 | Kategoriebezogener sprechender Anchor |
| Kategorien Intro | `/rezepte-und-wissen` | Rezeptideen und Warenkunde |
| Kategorien Orientierung | `/rezepte-und-wissen` | Rezepte und Warenkunde zu Feinkost |
| Kategorien Orientierung | `/faq` | FAQ zu Einkauf und Vorrat |
| Kategorien „Passt gut dazu“ | verwandte Kategorie | Kategoriebezogener sprechender Anchor |
| Rezepte | passende Kategorie | Kategoriebezogener sprechender Anchor |
| Warenkunde | passende Kategorie | Themenbezogener Ratgeber-Anchor |
| FAQ Kategoriefragen | passende Kategorie | Kategoriebezogener sprechender Anchor |

## Empfohlene Anchor-Texte

| Zielseite | Primäre Anchors | Varianten |
| --- | --- | --- |
| `/kategorien/antipasti` | Antipasti online kaufen | Antipasti für Buffet und Gäste, Feinkostplatte mit Antipasti planen |
| `/kategorien/salami-dauerwurst` | Salami & Dauerwurst für Brotzeit und Vorrat | Salami und Dauerwurst richtig einsetzen, herzhafte Wurstwaren für Platten |
| `/kategorien/hausmacher-wurst` | Hausmacher Wurst für rustikale Platten | Hausmacher Wurst online kaufen, Wurstwaren für Brotzeit |
| `/kategorien/schinken-pasteten` | Schinken und Pasteten entdecken | Schinken und Pasteten für kalte Platten |
| `/kategorien/suppen-konserven` | Suppen und Konserven für den Vorrat | Feinkost-Vorrat sinnvoll planen, Vorratsprodukte online kaufen |
| `/kategorien/fertiggerichte` | Fertiggerichte online kaufen | schnelle warme Mahlzeiten, Fertiggerichte für Vorrat |
| `/kategorien/kaese` | Käse für Buffet und Brotzeit | Käseplatte planen, Käse für Gäste |
| `/kategorien/grill-saison` | Feinkost für Grillabend und Gartenfest | Feinkost für Grillabende vorbereiten |
| `/kategorien/grossgebinde` | Großgebinde für Vereine und Gastronomie | Großgebinde für größere Mengen planen |
| `/rezepte-und-wissen` | Rezeptideen und Warenkunde | Rezepte und Warenkunde zu Feinkost |
| `/faq` | FAQ zu Einkauf und Vorrat | häufige Fragen zu Feinkost und Vorrat |

## Umgesetzte Dateien

- `lib/internal-links.ts`
- `components/category-grid.tsx`
- `components/product-teasers.tsx`
- `components/sortiment/sortiment-category-modules.tsx`
- `lib/sortiment-data.ts`
- `app/kategorien/[slug]/page.tsx`
- `app/rezepte-und-wissen/page.tsx`
- `app/faq/page.tsx`

## Hinweise

- Es wurden keine massenhaften Footer- oder Textlink-Wiederholungen ergänzt. Die wichtigsten Links erscheinen im Kontext: Einstieg, Anlass, Kategorie, Ratgeber oder FAQ.
- Externe Shop-CTAs bleiben erhalten, damit Conversion-Wege nicht verloren gehen.
- Die Linktexte variieren bewusst, damit nicht alle internen Links denselben Anchor verwenden.
