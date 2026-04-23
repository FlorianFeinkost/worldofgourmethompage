# Produktseiten-SEO-Template

## Ausgangslage

Im Projekt gab es vor dieser Änderung keine lokalen Produktdetailseiten. Produktähnliche Daten lagen nur als Beispiele innerhalb der Kategorieseiten vor:

- Produktname
- kurze Beschreibung
- externer Shop-Link
- Kategorie-Kontext

Es gab keine lokalen Daten für:

- Preis
- Verfügbarkeit
- SKU / GTIN / EAN
- Hersteller
- Zutaten
- Allergene
- Nährwerte
- echte Bewertungen

Deshalb wurden keine Fake-Angebotsdaten, keine Review-Daten und keine erfundenen Herstellerangaben ergänzt.

## Neue Struktur

### Datenquelle

Neue Datei:

- `lib/product-page-data.ts`

Die Datei erzeugt aus den vorhandenen Kategorie-Produktbeispielen lokale Produktseiten-Daten. Zusätzlich werden sinnvolle Fallback-Felder pro Kategorie gepflegt:

- Geschmack
- Verwendung
- Anlass
- Lagerung
- Serviervorschlag

Diese Fallbacks sind bewusst kategoriebasiert formuliert und vermeiden generische Herstellertexte.

### Route

Neue Route:

- `app/produkte/[slug]/page.tsx`

Die Route erzeugt statische Produktdetailseiten für alle vorhandenen Produktbeispiele. Unbekannte Produkt-Slugs sind durch `dynamicParams = false` ausgeschlossen.

## SEO-Elemente

Jede Produktseite erhält:

- eindeutigen `<title>` aus Produktname, Kategorie und Brand
- eindeutige Meta Description
- klare H1 mit Produktname
- Breadcrumbs
- Canonical auf `/produkte/[slug]`
- index/follow über die zentrale SEO-Logik
- interne Links zurück zur Kategorie
- "Passt gut zu"-Links auf verwandte Kategorien
- dezente CTAs zum externen Onlineshop und zur passenden Shop-Kategorie

## Strukturierte Daten

Neue Funktion:

- `createProductSchema(product)` in `lib/seo.ts`

Ausgegeben wird valides `Product`-Schema mit:

- `name`
- `description`
- `category`
- `image`
- `url`
- `brand`
- `isRelatedTo`
- `potentialAction`

Bewusst nicht ausgegeben:

- `offers`, weil keine lokalen Preis- oder Verfügbarkeitsdaten vorhanden sind
- `aggregateRating` oder `review`, weil keine belastbaren Bewertungsdaten vorhanden sind
- `sku`, `gtin`, `mpn`, weil diese Daten nicht im Projekt vorhanden sind

## Conversion-Elemente

Jede Produktseite enthält:

- primären CTA: Produkt im Onlineshop ansehen
- sekundären CTA: passende Shop-Kategorie
- Hinweis, dass verbindliche Produktdaten im Shop liegen
- Kategorie-Ratgeber-Link
- Sortiment-Link

Dadurch entsteht zusätzliche SEO-Fläche, ohne den Einkaufspfad zu verschleiern.

## Interne Verlinkung

Geändert:

- `app/kategorien/[slug]/page.tsx`

Die Produktkarten auf Kategorieseiten verlinken jetzt auf die lokalen Produkt-Erklärseiten. Von dort führen CTAs zum Onlineshop. So entsteht eine interne Linkebene:

Kategorie → Produktseite → verwandte Kategorien / Shop

## Indexierung und Sitemap

Geändert:

- `lib/indexation.ts`

Produktseiten werden in `indexableRoutes` aufgenommen:

- Typ: `Produkt`
- Priorität: `0.74`
- Änderungsfrequenz: `monthly`

Dadurch erscheinen sie automatisch in der Sitemap, sofern sie aus den vorhandenen Daten generiert werden.

## Betroffene Dateien

- `lib/product-page-data.ts`
- `app/produkte/[slug]/page.tsx`
- `lib/seo.ts`
- `lib/indexation.ts`
- `app/kategorien/[slug]/page.tsx`

## Offene Punkte

Für echte Produkt-Rich-Results sollten später strukturierte Shop-Daten angebunden werden:

- Preis
- Währung
- Verfügbarkeit
- SKU / GTIN
- Produktbilder auf Artikelebene
- Zutaten, Allergene und Nährwerte
- echte Bewertungen, falls rechtssicher verfügbar

Sobald diese Daten vorhanden sind, kann das `Product`-Schema um `offers`, `sku`, `gtin` und weitere Felder erweitert werden.
