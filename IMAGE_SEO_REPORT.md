# Image SEO Report

## Kurzfazit

Das Projekt nutzt statische Bilder unter `public/images`. Wegen `output: "export"` und `images.unoptimized: true` kann Next.js in diesem Setup keine automatische Bildoptimierung oder AVIF/WebP-Ausgabe über den Image Optimizer liefern. Deshalb wurden statische responsive JPEG-Varianten erzeugt und die wichtigsten Content-Bilder über native `srcset`-/`sizes`-Ausgabe gerendert.

## Gefundene Bildtypen

- Hero-Bilder: `public/images/hero`
- Kategorie-Bilder: `public/images/categories`
- Editorial-/Anwendungsbilder: `public/images/Anwendungsbereiche`
- Brand-Asset: `public/images/brand/logo worldofgourmet2.png`

## Ausgangslage

| Bereich | Problem | Änderung | Möglicher Performance-Effekt |
|---|---|---|---|
| Hero-, Kategorie- und Editorial-Bilder | Viele JPEGs lagen zwischen ca. 190 KB und 438 KB; bei statischem Export wurden sie nicht automatisch durch Next optimiert. | Responsive Varianten in `public/images/optimized` erzeugt: 640 px, 1024 px und bei breiten Bildern 1536 px. | Mobile Nutzer laden kleinere Dateien; große Hero-Bilder wurden komprimiert und können je nach Viewport deutlich weniger Transfer verursachen. |
| `next/image` mit `images.unoptimized: true` | `sizes` war im Code vorhanden, brachte im statischen Export aber keine echte Optimierung durch den Next Image Optimizer. | Neuer `ResponsiveImage`-Wrapper rendert native `img`-Tags mit `srcSet`, `sizes`, `loading`, `decoding` und `fetchPriority`. | Browser kann passende Bildbreite wählen; weniger unnötige Desktop-Bildlast auf kleineren Viewports. |
| ALT-Texte in Grid-Komponenten | ALT-Texte wurden aus Titel und Beschreibung zusammengesetzt. Das war nicht falsch, aber teils lang und wenig bildbeschreibend. | Zentrale ALT-Mapping-Logik in `lib/image-alt.ts` ergänzt und in Kategorie-/Anlass-/Sortiment-Modulen genutzt. | Bessere Bildsemantik für Screenreader und Bildsuche, ohne Keyword-Stuffing. |
| Hero- und Trust-Bilder | Einige ALT-Texte waren eher generisch, z. B. Sortimentsübersicht oder Auswahl von World of Gourmet. | Beschreibendere deutsche ALT-Texte ergänzt, z. B. Brotzeit, Feinkost-Buffet, Vorrat, Grillabend. | Klarere semantische Einordnung der Bilder. |
| Below-the-fold-Bilder | Nicht alle Bildstellen hatten explizites Lazy-Loading, weil es über `next/image` implizit gesteuert wurde. | `ResponsiveImage` lädt standardmäßig lazy; nur echte Hero-/LCP-Bilder werden eager mit hoher Priorität geladen. | Weniger frühe Netzwerklast für Bilder unterhalb des ersten Viewports. |
| Logo | Logo ist klein und funktional. | ALT von `World of Gourmet Logo` auf `Logo von World of Gourmet` präzisiert. | Geringer SEO-Effekt, bessere deutsche Accessibility-Formulierung. |

## Geänderte Dateien und Komponenten

| Datei/Komponente | Problem | Änderung | Effekt |
|---|---|---|---|
| `components/responsive-image.tsx` | Kein eigener Mechanismus für responsive statische Bildvarianten. | Neuer Wrapper für `srcSet`, `sizes`, Lazy-Loading und Fetch-Priorität. | Grundlage für responsive Bilder im Static Export. |
| `lib/image-alt.ts` | ALT-Texte waren dezentral und teils aus Copy zusammengesetzt. | Zentrale, beschreibende ALT-Texte je Bildpfad. | Konsistentere Bildsemantik. |
| `components/ui/page-hero.tsx` | Große Hero-Bilder wurden über unoptimiertes `next/image` ausgespielt. | Wechsel auf `ResponsiveImage` mit passenden `sizes`; Startseiten-Hero bleibt priorisiert. | Bessere LCP-Steuerung und responsive Bildauswahl. |
| `components/category-grid.tsx` | Kategorie-Bilder nutzten lange generierte ALT-Texte. | Zentrale ALT-Texte und responsive Varianten. | Bessere SEO-/A11y-Semantik, kleinere mobile Bilddownloads. |
| `components/product-teasers.tsx` | Anlassbilder nutzten lange generierte ALT-Texte und zu grobe `sizes`. | Zentrale ALT-Texte, optimierte `sizes` für 5-Spalten-Layout. | Präzisere Bildauswahl im Browser. |
| `components/sortiment/sortiment-category-modules.tsx` | Kategorie-Module hatten generierte ALT-Texte und unoptimierte Quelle. | Zentrale ALT-Texte und responsive Varianten. | Weniger Bildlast in Sortimentsmodulen. |
| `components/trust-section.tsx` | Trust-Bild war groß und nicht über eigene responsive Varianten steuerbar. | Wechsel auf `ResponsiveImage`. | Reduzierte Bildlast im Startseitenverlauf. |
| `components/why/role-section.tsx` | ALT war zu allgemein. | ALT beschreibt Feinkost-Vorrat mit Konserven, Antipasti und haltbaren Spezialitäten. | Bessere redaktionelle Bildsemantik. |
| `components/why/audience-section.tsx` | ALT war knapp und allgemein. | ALT beschreibt Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot. | Bessere Bildkontextualisierung. |
| `app/rezepte-und-wissen/page.tsx` | Editorial-Hero-Bild hatte unoptimierte Quelle. | Wechsel auf `ResponsiveImage`, ALT präzisiert. | Bessere Performance und Semantik für Hub-Seite. |
| `components/hero-section.tsx` | Hero-ALT war generisch. | Media-Label auf konkrete Feinkostauswahl für Zuhause, Gäste und Vorrat geändert. | Bessere H1-/Hero-Bild-Kohärenz. |
| `components/sortiment/sortiment-hero.tsx` | Media-Label war `Sortimentsübersicht`. | Konkreter ALT: Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot. | Weniger generisch. |
| `components/why/why-hero.tsx` | Media-Label war `Auswahl von World of Gourmet`. | Konkreter ALT: Brotzeit mit Salami, Käse, Antipasti und Brot. | Bessere Bildbeschreibung. |
| `components/site-header.tsx` | Logo-ALT war englisch/deutsch gemischt. | `Logo von World of Gourmet`. | Bessere deutsche Accessibility. |
| `components/site-footer.tsx` | Logo-ALT war englisch/deutsch gemischt. | `Logo von World of Gourmet`. | Bessere deutsche Accessibility. |

## Erzeugte responsive Varianten

Neue Dateien liegen unter:

- `public/images/optimized/Anwendungsbereiche`
- `public/images/optimized/categories`
- `public/images/optimized/hero`

Beispiele für Größenreduktion:

| Original | Originalgröße | Responsive Varianten |
|---|---:|---:|
| `public/images/hero/hero-bild-2.jpeg` | ca. 392,7 KB | 640 px ca. 52,8 KB, 1024 px ca. 116,2 KB, 1536 px ca. 263,6 KB |
| `public/images/categories/Fertiggerichte.jpeg` | ca. 437,6 KB | 640 px ca. 63,0 KB, 1024 px ca. 134,3 KB, 1536 px ca. 289,1 KB |
| `public/images/categories/3-gruende.jpeg` | ca. 392,7 KB | 640 px ca. 52,8 KB, 1024 px ca. 116,2 KB, 1536 px ca. 263,6 KB |
| `public/images/anwendungsbereiche/buffet.jpeg` | ca. 358,5 KB | 640 px ca. 107,6 KB, 1024 px ca. 233,4 KB |

## Moderne Bildformate

Nicht direkt umgesetzt, weil im Projekt keine Bildpipeline wie Sharp, ImageMagick, Squoosh oder ein CDN-Optimizer vorhanden ist und `next/image` wegen Static Export unoptimiert läuft. Die technische Grundlage ist aber vorbereitet: Der `ResponsiveImage`-Wrapper kann später um `<source type="image/avif">` oder `<source type="image/webp">` erweitert werden, sobald AVIF/WebP-Dateien zuverlässig erzeugt werden.

## Validierung

- `npm.cmd run build` erfolgreich.
- 25 statische Seiten werden generiert.
- Keine fehlenden ALT-Attribute in den verwendeten Content-Bildkomponenten gefunden.
