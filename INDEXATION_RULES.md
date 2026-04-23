# Indexierungs- und Duplicate-Content-Regeln

## Geprüfte URL-Typen

| URL-Typ | Beispiele | Status | Regel |
|---|---|---|---|
| Startseite | `/` | Index | Canonical auf `/`, in Sitemap |
| Sortiment | `/sortiment/` | Index | Canonical auf `/sortiment/`, in Sitemap |
| Kategorieseiten | `/kategorien/antipasti/` | Index | Nur definierte Kategorie-Slugs aus `categoryPages`, Canonical auf jeweilige Kategorie, in Sitemap |
| Produktseiten | `/produkte/antipasti-mediterranes-gemuse/` | Index | Nur generierte Produkt-Slugs aus `productPages`, Canonical auf jeweilige Produktseite, in Sitemap |
| Content-Hub | `/rezepte-und-wissen/` | Index | Canonical auf `/rezepte-und-wissen/`, in Sitemap |
| Ratgeberartikel | `/rezepte-und-wissen/antipasti-platte/` | Index | Nur definierte Artikel-Slugs aus `hubArticles`, Canonical auf jeweiligen Artikel, in Sitemap |
| Trust-Seite | `/warum/` | Index | Canonical auf `/warum/`, in Sitemap |
| FAQ | `/faq/` | Index | Canonical auf `/faq/`, in Sitemap |
| 404 / unbekannte Slugs | unbekannte Kategorie- oder Ratgeber-Slugs | Noindex | 404-Seite mit `robots: noindex, nofollow`; dynamische Slugs auf statische Parameter begrenzt |
| Filter-/Sortierseiten | `?filter=`, `?sort=`, `?order=` | Nicht indexieren | Keine lokalen Routen vorhanden; per robots.txt als Crawling-Falle blockiert |
| Pagination | `?page=`, `?p=` | Nicht indexieren | Keine lokalen paginierten Routen vorhanden; per robots.txt blockiert |
| Suchergebnisse | `/suche`, `/search`, `?q=`, `?s=` | Nicht indexieren | Keine lokalen Suchrouten vorhanden; per robots.txt blockiert |
| Tracking-/Session-Parameter | `utm_*`, `gclid`, `fbclid`, `msclkid`, `session`, `sid`, `token` | Nicht indexieren | Canonicals der Seiten bleiben parameterfrei; Crawling-Muster per robots.txt reduziert |

## Implementierte Regeln

### Zentrale Indexierungsquelle

Neu angelegt:

- `lib/indexation.ts`

Dort werden alle indexierbaren Canonical-URLs, URL-Typen, Prioritäten, Änderungsfrequenzen und robots.txt-Disallow-Muster gepflegt. Da `next.config.mjs` `trailingSlash: true` nutzt, werden Canonical-URLs und Sitemap-URLs mit abschließendem Slash ausgegeben; die Startseite bleibt `/`.

### Sitemap

Geändert:

- `app/sitemap.xml/route.ts`

Die Sitemap wird jetzt ausschließlich aus `indexableRoutes` generiert. Dadurch landen nur indexierbare Canonical-URLs in der Sitemap:

- keine Parameter-URLs
- keine unbekannten dynamischen Slugs
- keine 404-Seiten
- keine Filter-, Sortier-, Such- oder Pagination-Varianten

Priorisierung:

- Startseite: `1.0`
- Sortiment: `0.9`
- Kategorien: `0.86`
- Content-Hub: `0.82`
- Ratgeber: `0.78`
- Produktseiten: `0.74`
- FAQ und Warum-Seite: `0.7`

### Robots.txt

Geändert:

- `app/robots.ts`

Ergänzte Disallow-Regeln für nicht wertvolle oder potenziell duplizierende URL-Muster:

- `/suche`
- `/search`
- `/konto`
- `/warenkorb`
- `/checkout`
- `/login`
- `/admin`
- `/*?*filter=`
- `/*?*filters=`
- `/*?*sort=`
- `/*?*order=`
- `/*?*page=`
- `/*?*p=`
- `/*?*q=`
- `/*?*s=`
- `/*?*utm_`
- `/*?*gclid=`
- `/*?*fbclid=`
- `/*?*msclkid=`
- `/*?*session=`
- `/*?*sid=`
- `/*?*token=`

Hinweis: Da keine lokalen Filter-/Sortier-/Suchseiten existieren, sind diese Regeln präventiv. Die vorhandenen Seiten setzen zusätzlich parameterfreie Canonicals.

### Dynamische Routen

Geändert:

- `app/kategorien/[slug]/page.tsx`
- `app/rezepte-und-wissen/[slug]/page.tsx`

Für beide dynamischen Routentypen ist `dynamicParams = false` gesetzt. Dadurch sind nur die statisch generierten Slugs indexierbar:

- Kategorien aus `categoryPages`
- Produktseiten aus `productPages`
- Ratgeberartikel aus `hubArticles`

Unbekannte Slugs werden nicht als Thin-Content-Varianten erzeugt.

### 404 / Not Found

Geändert:

- `app/not-found.tsx`

Die Not-Found-Seite setzt jetzt explizit:

- `robots.index = false`
- `robots.follow = false`

Damit werden Fehlerseiten nicht versehentlich indexiert.

### Canonicals und Robots-Meta

Geändert:

- `lib/seo.ts`

Die zentrale Metadatenfunktion `createSeoMetadata` setzt weiterhin indexierbare, parameterfreie Canonicals und ergänzt konsistente Googlebot-Regeln:

- `index: true`
- `follow: true`
- `max-image-preview: large`
- `max-snippet: -1`
- `max-video-preview: -1`

## Duplicate-Content-Bewertung

Aktuell wurden keine echten lokalen Duplicate-Content-Routen gefunden:

- keine Filterseiten
- keine Sortierseiten
- keine Pagination
- keine Suchergebnisseiten
- keine Produktdetailseiten
- keine Session-URLs

Potenzielle Risiken entstehen nur, wenn dieselben statischen Seiten mit Tracking- oder Sortierparametern aufgerufen werden. Dieses Risiko wird durch parameterfreie Canonicals und robots.txt-Regeln reduziert.

## Verbesserungsvorschläge für später

- Wenn echte Shop-Filter oder Suche in dieses Projekt integriert werden, sollten diese Seiten serverseitig oder über Middleware mit `noindex, follow` behandelt werden, statt sie nur per robots.txt zu blockieren.
- Wenn eine paginierte Kategorieansicht entsteht, sollte Seite 1 canonical auf die Kategorie zeigen; Folgeseiten sollten nur indexiert werden, wenn sie eigenständigen Mehrwert haben.
- Wenn Produktseiten ergänzt werden, sollten nur verfügbare, kanonische Produktdetailseiten in die Sitemap aufgenommen werden.
- Bei Deployment prüfen, ob die Domain konsequent auf die Variante mit Trailing Slash normalisiert. Die aktuellen Canonicals und Sitemap-URLs folgen `trailingSlash: true`.

## Validierung

- `npm.cmd run build` erfolgreich.
- 25 statische Seiten werden generiert.
- Sitemap und robots.txt werden weiterhin statisch erzeugt.
