# SEO-Änderungen für World of Gourmet

## Analyseumfang

Geprüft wurden die SEO-relevanten App-Router-Dateien, Templates, Komponenten, Datenquellen und Rendering-Logiken:

- `app/layout.tsx`
- `app/page.tsx`
- `app/sortiment/page.tsx`
- `app/kategorien/[slug]/page.tsx`
- `app/rezepte-und-wissen/page.tsx`
- `app/faq/page.tsx`
- `app/warum/page.tsx`
- `app/robots.ts`
- `app/sitemap.xml/route.ts`
- `components/site-header.tsx`
- `components/site-footer.tsx`
- `components/category-grid.tsx`
- `components/product-teasers.tsx`
- `components/sortiment/sortiment-category-modules.tsx`
- `lib/category-page-data.ts`
- `lib/homepage-data.ts`
- `lib/sortiment-data.ts`
- `lib/recipes-knowledge-data.ts`

## Gefundene Probleme nach Priorität

### P1

- Kategorie-Seiten nutzten generische Title-Tags nach dem Muster `{Kategorie} online kaufen`. Dadurch wurden wichtige transaktionale Suchintentionen wie `antipasti online kaufen`, `käse online kaufen`, `salami online kaufen`, `fertiggerichte online kaufen` und `suppen und konserven online kaufen` nicht präzise genug abgedeckt.
- Meta Descriptions der Kategorien kamen aus kurzen Kategorie-Descriptions und waren für Suchergebnisse teilweise zu allgemein.
- Kategorie-Seiten hatten zwar Breadcrumb-Schema, aber keine sichtbaren Breadcrumbs für Nutzer und interne Kontextsignale.
- Es fehlte ein strukturiertes `CollectionPage`/`ItemList`-Signal für Kategorie- und Sortimentseiten.
- Footer-Kategorielinks führten direkt auf externe Shop-Kategorie-URLs. Dadurch wurde interne Linkkraft von einer globalen Navigationsebene zu wenig auf die indexierbaren Kategorie-Landingpages verteilt.

### P2

- Die Startseite und wichtige Unterseiten hatten teilweise nicht optimal fokussierte Title-/Description-Texte für die Ziel-Keywords `feinkost online kaufen`, `delikatessen online shop` und `gourmet lebensmittel online`.
- Twitter-/Social-Metadaten wurden auf manchen Unterseiten von der globalen Startseiten-Metadata geerbt.
- Bild-ALT-Texte waren bei Kategorie- und Anlassbildern oft nur der Name der Kategorie oder des Teasers. Das war verständlich, aber semantisch dünn.
- E-E-A-T-/Trust-Signale existierten im sichtbaren Content, waren aber im strukturierten `Organization`-Schema noch knapper als sinnvoll.
- Hreflang war nicht vorhanden. Für eine rein deutsche Seite wurde ein `de-DE` Self-Alternate ergänzt.

### P3

- `robots.ts` und `sitemap.xml` waren grundsätzlich sauber. Keine akuten Indexierungsblocker gefunden.
- H1/H2-Struktur war insgesamt solide. Einzelne wiederholte H2 in FAQ-/Kartenbereichen sind akzeptabel, aber langfristig kann eine feinere H3-Struktur für Kartenfragen geprüft werden.
- Core-Web-Vitals-Risiken sind niedrig bis moderat: Next Image wird genutzt, zentrale Bilder sind lokal. Der feste Header und große Hero-Bilder sollten nach Live-Deployment dennoch mit Lighthouse/PageSpeed geprüft werden.
- Duplicate-Content-Risiko besteht vor allem durch ähnliche Kategorie-Muster. Die individuellen Meta-Daten, Guides, FAQs und Related Links reduzieren dieses Risiko bereits, sollten aber mit echten Produktdaten weiter gestärkt werden.

## Umgesetzte Änderungen

### Titles und Meta Descriptions

- Startseite auf `Feinkost online kaufen | World of Gourmet` fokussiert.
- Sortimentseite auf `Delikatessen Online Shop & Sortiment` fokussiert.
- Rezepte-/Wissensseite auf informationale Suchintentionen zu Feinkost, Rezepten, Buffet, Grillabend und Vorrat ausgerichtet.
- FAQ- und Warum-Seite mit klareren Trust- und Einkaufsbezügen versehen.
- Jede Kategorie erhält nun individuelle, natürliche SEO-Titles und Meta Descriptions über `lib/seo.ts`.

### Canonicals, Robots und Hreflang

- Bestehende Canonicals beibehalten und geprüft.
- `de-DE` Self-Alternate auf den wichtigsten statischen Seiten und Kategorie-Seiten ergänzt.
- Robots-Direktiven bleiben index/follow. Keine Noindex-Fehler gefunden.

### Strukturierte Daten

- Zentrale SEO-Helfer in `lib/seo.ts` ergänzt.
- `Organization`-Schema erweitert um `legalName`.
- `WebSite`-Schema ergänzt.
- Startseite erhält ein `ItemList`-Schema der Feinkost-Kategorien.
- Sortimentseite erhält ein `CollectionPage`-Schema mit `ItemList`.
- Kategorie-Seiten erhalten zusätzlich zum vorhandenen FAQ-Schema:
  - sichtbares Breadcrumb-Rendering
  - `BreadcrumbList` über Helper
  - `CollectionPage` mit `ItemList`, Hauptbild und Shop-Action
- Rezepte-/Wissensseite erhält zusätzlich `BreadcrumbList` und `ItemList` für Warenkunde-Links.

### Interne Verlinkung

- Footer-Kategorielinks verweisen nun intern auf `/kategorien/...` statt direkt auf externe Shop-Kategorien.
- Externe Shop-CTAs bleiben erhalten, damit Conversion-Wege nicht entfernt werden.
- Sichtbare Breadcrumbs auf Kategorie-Seiten stärken Orientierung und interne Verlinkung.

### Bild-ALT-Texte

- Kategorie- und Anlassbilder erhalten beschreibendere ALT-Fallbacks aus Name und Beschreibung.
- Kategorie-Hero-Bilder nutzen individuelle SEO-ALT-Texte aus `lib/seo.ts`.

### Thin Content und E-E-A-T

- Bestehende Kategorie-Guides, FAQ-Blöcke, Related Links und Shop-CTAs wurden strukturell besser ausgezeichnet.
- Trust-Signale zur Feinkostspezialisten AB GmbH wurden in strukturierte Daten übernommen, ohne unbelegte Details wie Adresse, Bewertungen oder Zertifikate zu erfinden.

## Betroffene Dateien

- `lib/seo.ts`
- `components/breadcrumbs.tsx`
- `app/layout.tsx`
- `app/page.tsx`
- `app/sortiment/page.tsx`
- `app/kategorien/[slug]/page.tsx`
- `app/rezepte-und-wissen/page.tsx`
- `app/faq/page.tsx`
- `app/warum/page.tsx`
- `components/site-footer.tsx`
- `components/category-grid.tsx`
- `components/product-teasers.tsx`
- `components/sortiment/sortiment-category-modules.tsx`

## Validierung

- `npm.cmd run build` wurde erfolgreich ausgeführt.
- Der statische Export erzeugt 19 Seiten.
- Stichproben in `out/index.html`, `out/sortiment/index.html` und `out/kategorien/antipasti/index.html` zeigen:
  - korrekte Titles
  - korrekte Meta Descriptions
  - Canonicals
  - `de-DE` Alternate
  - strukturierte Daten für Organization, WebSite, ItemList, BreadcrumbList und CollectionPage

## Offene Punkte und Annahmen

- Es wurden keine echten Produktpreise, Verfügbarkeiten, Bewertungen oder Versandinformationen ergänzt, weil diese Daten im Projekt nicht vorhanden sind. Product-/Offer-Schema sollte erst mit verlässlichen Produktdaten aus dem Shop oder CMS ergänzt werden.
- Adresse, Telefonnummer, Rückgabe-/Versandbedingungen und weitere Merchant-Trust-Daten sollten nur ergänzt werden, wenn sie verbindlich und aktuell aus dem Shop/CMS vorliegen.
- Für maximale Conversion- und SEO-Wirkung sollten mittelfristig echte Produkt-Teaser pro Kategorie eingebunden werden, idealerweise mit Preis, Bild, Verfügbarkeit und internem Tracking.
- Nach Deployment sollten Google Search Console, Rich Results Test, PageSpeed Insights und ein Crawl mit Screaming Frog/Sitebulb prüfen, ob Canonicals, Statuscodes, trailing slashes und strukturierte Daten live exakt wie im Export ausgeliefert werden.
