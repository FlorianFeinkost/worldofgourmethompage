# Landingpage: Für die Brotzeit

## Ziel

Für `worldofgourmet.de` wurde eine eigenständige App-Router-Landingpage für den Einkaufsanlass `Für die Brotzeit` angelegt und mit finalen SEO-/Nutzertexten befüllt.

## Route

- URL: `/fuer-die-brotzeit`
- Fokus-Keyword: `feinkost für die brotzeit`
- Canonical: `/fuer-die-brotzeit`
- Route-Datei: `app/fuer-die-brotzeit/page.tsx`

## Geänderte Dateien

- `app/fuer-die-brotzeit/page.tsx`
- `components/brotzeit/brotzeit-sections.tsx`
- `lib/brotzeit-data.ts`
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
   - finaler Einleitungstext
   - 4 Highlights
4. Kategorie-Teaser-Grid
   - Käse
   - Salami & Dauerwurst
   - Hausmacher Wurst
   - Schinken & Pasteten
   - Antipasti
5. Brotzeit-Szenarien
   - klassische Brotzeit zuhause
   - Brotzeit für Besuch oder kleine Runde
   - schnelle herzhafte Auswahl ohne großen Aufwand
6. Zusammenstellung / Auswahlhilfe
   - 4 Auswahlpunkte
   - interne Links zu angrenzenden Hubs
7. Trust-/Qualitätsblock
   - kuratierte Kategorien
   - professioneller Blick
   - unkomplizierte Zusammenstellung
8. FAQ
   - Datenarray in `lib/brotzeit-data.ts`
   - sichtbare FAQ-Struktur
   - FAQPage JSON-LD
9. Abschluss-CTA

## Content-Struktur

Alle Inhalte liegen datengesteuert in `lib/brotzeit-data.ts`.

Felder:

- `hero`
- `intro`
- `highlights`
- `categoryTeasers`
- `scenarios`
- `selectionPoints` als `selection.points`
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

## Interne Verlinkung

Genutzt:

- Header: `Für die Brotzeit` verlinkt auf `/fuer-die-brotzeit`
- Footer: `Für die Brotzeit` verlinkt auf `/fuer-die-brotzeit`
- Startseiten-Teaser `Für die Brotzeit` verlinkt auf `/fuer-die-brotzeit`
- Kategorie-Teaser verlinken auf:
  - `/kategorien/kaese`
  - `/kategorien/salami-dauerwurst`
  - `/kategorien/hausmacher-wurst`
  - `/kategorien/schinken-pasteten`
  - `/kategorien/antipasti`
- Auswahlhilfe verlinkt auf:
  - `/fuer-gaeste-und-buffet`
  - `/#fuer-den-vorrat`
  - `/rezepte-und-wissen`
  - `/faq`
- Abschluss-CTA verlinkt auf `/sortiment`

## Annahmen

- Die passende Route ist `/fuer-die-brotzeit`, weil der Anlass zuvor nur als Startseiten-Anker vorhanden war.
- App Router ist die primäre Architektur.
- Bestehende Komponenten und Tailwind-Patterns bleiben maßgeblich.
- Die Texte orientieren sich nur an den tatsächlich relevanten Sortimenten: Käse, Salami & Dauerwurst, Hausmacher Wurst, Schinken & Pasteten und Antipasti.
