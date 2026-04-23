# Landingpage-Struktur: Für Gäste & Buffet

## Ziel

Für `worldofgourmet.de` wurde eine eigenständige App-Router-Landingpage für den Einkaufsanlass `Für Gäste & Buffet` angelegt.

Die Seite wurde zuerst als Struktur vorbereitet und anschließend mit dem gelieferten finalen Seitentext befüllt.

## Route

- URL: `/fuer-gaeste-und-buffet`
- Fokus-Keyword: `feinkost für gäste und buffet`
- Canonical: `/fuer-gaeste-und-buffet`
- Route-Datei: `app/fuer-gaeste-und-buffet/page.tsx`

## Geänderte Dateien

- `app/fuer-gaeste-und-buffet/page.tsx`
- `components/guests-buffet/guests-buffet-sections.tsx`
- `lib/guests-buffet-data.ts`
- `lib/seo.ts`
- `lib/indexation.ts`
- `components/site-header.tsx`
- `components/site-footer.tsx`
- `lib/homepage-data.ts`

## Seiten-Outline

1. Breadcrumbs
2. Hero
   - genau eine H1
   - Subline
   - 2 CTAs
3. Intro-Block
   - finaler Introtext
   - 3 Highlights
4. Auswahl-Abschnitt
   - typische Komponenten für ein Feinkost-Buffet
5. Kategorie-Teaser-Grid
   - Antipasti
   - Käse
   - Salami & Dauerwurst
   - Schinken & Pasteten
   - Fertiggerichte
   - Suppen & Konserven
6. Nutzungsszenarien
   - 3 Buffet-Ideen als strukturierte Cards
7. Mengen- und Auswahlhilfe
   - 4 Planungsfelder
8. Trust-/Qualitätsblock
   - 3 Trust-Punkte
9. FAQ
   - Datenarray in `lib/guests-buffet-data.ts`
   - sichtbare FAQ-Struktur
   - FAQPage JSON-LD
10. Abschluss-CTA

## Content-Struktur

Alle Inhalte liegen datengesteuert in `lib/guests-buffet-data.ts`.

Vorbereitete Felder:

- `hero`
- `intro`
- `highlights`
- `selection`
- `categoryTeasers`
- `scenarios`
- `planningPoints` als `planning.points`
- `trustPoints` als `trust.points`
- `faqs`
- `closingCta`

## SEO und strukturierte Daten

Implementiert:

- Metadata-Struktur mit `title`, `description`, `canonical`
- BreadcrumbList JSON-LD
- FAQPage JSON-LD
- CollectionPage JSON-LD mit ItemList der Kategorie-Teaser
- Sitemap-/Indexierungs-Anbindung über `lib/indexation.ts`

Die FAQ-Antworten und Meta Description wurden mit dem gelieferten finalen Seitentext befüllt.

## Interne Verlinkung

Neu oder angepasst:

- Header: `Für Gäste & Buffet` verlinkt auf `/fuer-gaeste-und-buffet`
- Footer: `Für Gäste & Buffet` verlinkt auf `/fuer-gaeste-und-buffet`
- Startseiten-Teaser `Für Gäste & Buffet` verlinkt auf `/fuer-gaeste-und-buffet`
- Kategorie-Teaser verlinken auf die bestehenden Kategorie-Routen
- Hero-CTA verlinkt intern auf den Kategorieabschnitt
- Zweite Hero-CTA verlinkt auf die Mengenhilfe
- Abschluss-CTA verlinkt auf `/sortiment`

## Weiterhin pflegbare Inhalte

- Hero-H1 und Subline
- Intro-Titel und Intro-Absätze
- Highlights
- Auswahl-Text und Komponentenliste
- Kategorie-Texte, Bulletpoints und interne Links
- Buffet-Ideen
- Mengenhilfe
- Trust-Block
- FAQ-Fragen und FAQ-Antworten
- Abschluss-CTA
- Meta Description

## Annahmen

- Die passende neue Route ist `/fuer-gaeste-und-buffet`, weil der Anlass bisher nur als Startseiten-Anker vorhanden war.
- App Router ist die primäre Architektur.
- Bestehende Komponenten und Tailwind-Patterns bleiben maßgeblich.
- Der vom Nutzer gelieferte finale Seitentext ist die aktuelle inhaltliche Basis.
