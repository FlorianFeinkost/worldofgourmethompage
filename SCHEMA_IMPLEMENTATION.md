# Strukturierte Daten für World of Gourmet

## Ziel

Die strukturierten Daten sollen Google und anderen Suchsystemen die Seitenarten, Organisation, Navigation, Kategorien, FAQ-Inhalte und Ratgeberinhalte klarer erklären. Es wurden nur Schemas ergänzt oder beibehalten, die durch sichtbare Inhalte und vorhandene Daten im Projekt gedeckt sind.

## Implementierte Schema.org-Typen

| Typ | Status | Einsatzort | Begründung |
| --- | --- | --- | --- |
| `Organization` | implementiert | global in `app/layout.tsx` über `lib/seo.ts` | World of Gourmet und die Feinkostspezialisten AB GmbH sind sichtbar als Marke/Betreiber genannt. |
| `WebSite` | implementiert | global in `app/layout.tsx` über `lib/seo.ts` | Die Website ist eindeutig deutschsprachig und kann global beschrieben werden. |
| `BreadcrumbList` | implementiert | Kategorien, Sortiment, FAQ, Warum, Rezepte & Wissen | Diese Seiten haben eine klare Hierarchie unter der Startseite. Für die Startseite selbst wurde kein Breadcrumb gesetzt. |
| `ItemList` | implementiert | Startseite, Sortiment, Kategorien, Rezepte & Wissen | Listen von Kategorien, Beispielprodukten und Ratgeberverweisen sind sichtbar vorhanden. |
| `CollectionPage` | implementiert | Sortiment, Kategorie-Seiten | Sortiment und Kategorien sind Sammel-/Landingpages für Produktbereiche. |
| `FAQPage` | implementiert | FAQ-Seite, Kategorie-Seiten, Rezepte & Wissen | Die Fragen und Antworten sind sichtbar auf den jeweiligen Seiten vorhanden. |
| `Article` | implementiert | Rezepte & Wissen | Die Seite enthält Ratgeber-/Warenkunde-Inhalte und wird als deutschsprachiger Artikel/Ratgeber ausgezeichnet. |
| `Recipe` | beibehalten | Rezepte & Wissen | Die sichtbaren Rezeptideen enthalten Titel, Beschreibung, Zeit, Portionen, Zutaten und Schritte. |
| `Product` | nicht implementiert | keine | Im Projekt liegen keine belastbaren Produktdaten mit Preis, Verfügbarkeit, Produktbild pro Produkt und Produkt-URL als echte Produktdetailseite vor. |
| Review-/Rating-Markup | nicht implementiert | keine | Es gibt keine systematisch belegten Bewertungsdaten pro Produkt oder Kategorie. Fake-Review-Markup wurde bewusst vermieden. |
| `BlogPosting` | nicht implementiert | keine | Es gibt keine einzelnen Blogpost-URLs mit Veröffentlichungsdatum/Autor. Die bestehende Ratgeberseite wird stattdessen als `Article` ausgezeichnet. |

## Änderungen im Code

### `lib/seo.ts`

- `Organization` und `WebSite` wurden mit stabilen `@id`-Werten versehen:
  - `https://worldofgourmet.de/#organization`
  - `https://worldofgourmet.de/#website`
- `WebSite.publisher` referenziert die Organisation per `@id`.
- Kategorie-`CollectionPage`-Schemas referenzieren die Website per `@id`, statt das komplette `WebSite`-Objekt erneut einzubetten.
- `createArticleSchema` wurde ergänzt, um Ratgeberinhalte valide und wiederverwendbar auszuzeichnen.

### `app/layout.tsx`

- Globales JSON-LD für `Organization` und `WebSite` bleibt zentral eingebunden.
- Keine zusätzlichen Organisation-Duplikate auf Unterseiten.

### `app/kategorien/[slug]/page.tsx`

Bereits vorhandene und beibehaltene Schemas:

- `FAQPage` pro Kategorie
- `BreadcrumbList`
- `CollectionPage` mit `ItemList` für sichtbare Beispielauswahl

Nicht ergänzt:

- Kein `Product`-Schema, weil die Kategorie-Beispiele keine vollständigen Produktdaten mit Preis, Verfügbarkeit und Produktdetaildaten sind.

### `app/sortiment/page.tsx`

- `CollectionPage` mit `ItemList` für die sichtbaren Sortimentskategorien bleibt erhalten.
- `BreadcrumbList` wurde ergänzt:
  - Startseite
  - Sortiment
- `CollectionPage.isPartOf` referenziert die globale Website per `@id`.

### `app/rezepte-und-wissen/page.tsx`

Beibehalten:

- `Recipe` für sichtbare Rezeptideen
- `FAQPage` für sichtbare Fragen
- `BreadcrumbList`
- `ItemList` für sichtbare Warenkunde-Links

Ergänzt:

- `Article` für die Ratgeberseite als Ganzes, inklusive Headline, Beschreibung, URL, Bild, Sprache, Autor/Publisher und Keywords.

Nicht ergänzt:

- Kein `BlogPosting`, da keine einzelnen Blogbeiträge mit Datum und Autorenstruktur vorhanden sind.

### `app/faq/page.tsx`

- `FAQPage` bleibt für sichtbare FAQ-Inhalte aktiv.
- `BreadcrumbList` wurde ergänzt:
  - Startseite
  - FAQ

### `app/warum/page.tsx`

- `BreadcrumbList` wurde ergänzt:
  - Startseite
  - Warum World of Gourmet
- Kein separates `Organization`-Schema, da dieses global bereits vorhanden ist.

## Bewusste Nicht-Implementierungen

### Product

`Product`-Markup wurde nicht ergänzt, obwohl Kategorie-Seiten produktnahe Beispiele enthalten. Gründe:

- Es fehlen echte Produktdetaildaten im lokalen Projekt.
- Es fehlen Preise.
- Es fehlen Verfügbarkeiten.
- Es fehlen eindeutige Produktbilder pro Beispielprodukt.
- Die vorhandenen Einträge sind Beispielauswahl/Kategorie-Teaser, keine vollständigen Produktobjekte.

Sobald echte Shop- oder CMS-Daten verfügbar sind, kann pro Produkt ein `Product`-Schema mit mindestens `name`, `image`, `description`, `url` und, falls vorhanden, `offers.price`, `offers.priceCurrency` und `offers.availability` ergänzt werden.

### Review und AggregateRating

Bewertungs-Markup wurde nicht ergänzt. Einzelne sichtbare Kundenstimmen reichen nicht für belastbares, systematisches Review-Markup pro Produkt oder Organisation. Dadurch werden Richtlinienrisiken vermieden.

### SearchAction

Ein `SearchAction` für `WebSite` wurde nicht ergänzt, weil im Projekt keine interne Suchfunktion oder Suchergebnisroute sichtbar ist.

## Validierung

Der Build wurde erfolgreich ausgeführt:

```bash
npm.cmd run build
```

Ergebnis:

- 19 statische Seiten wurden generiert.
- TypeScript- und Next.js-Build laufen ohne Fehler.

## Empfohlene nächste Prüfungen nach Deployment

- Google Rich Results Test für:
  - Startseite
  - `/sortiment`
  - eine Kategorie, z. B. `/kategorien/antipasti`
  - `/rezepte-und-wissen`
  - `/faq`
- Schema.org Validator für die vollständigen JSON-LD-Blöcke.
- Google Search Console nach dem Deployment auf strukturierte Daten und Rich-Result-Hinweise prüfen.
