# Content-Cluster-Plan: Rezepte & Wissen

## Ziel

Der Bereich `Rezepte & Wissen` wird als SEO-Content-Hub für informationale Suchanfragen rund um Feinkost, Brotzeit, Buffet, Gäste und Vorrat aufgebaut. Die Top-6-Artikel sind bereits als indexierbare Seiten umgesetzt.

## Umgesetzte Top-6-Artikel

| Priorität | Keyword | Suchintention | Ziel-URL | Interne Linkziele | CTA-Zielseite |
|---|---|---|---|---|---|
| P1 | was gehört auf eine antipasti platte | Anleitung für Gäste, Vorspeise und Buffet | `/rezepte-und-wissen/antipasti-platte` | `/kategorien/antipasti`, `/kategorien/salami-dauerwurst`, `/kategorien/kaese`, `/kategorien/schinken-pasteten` | `/kategorien/antipasti` |
| P1 | käseplatte zusammenstellen | Reihenfolge, Mengen und Kombinationen planen | `/rezepte-und-wissen/kaeseplatte-zusammenstellen` | `/kategorien/kaese`, `/kategorien/antipasti`, `/kategorien/salami-dauerwurst`, `/kategorien/schinken-pasteten` | `/kategorien/kaese` |
| P1 | feinkost für gäste und buffet | Buffet planen und Einkaufsliste erstellen | `/rezepte-und-wissen/feinkost-gaeste-buffet-einkaufsliste` | `/kategorien/antipasti`, `/kategorien/kaese`, `/kategorien/schinken-pasteten`, `/kategorien/fertiggerichte`, `/kategorien/grossgebinde` | `/sortiment` |
| P1 | feinkost vorrat kaufen | Vorratsplanung mit Kaufbezug | `/rezepte-und-wissen/feinkost-vorrat-anlegen` | `/kategorien/suppen-konserven`, `/kategorien/fertiggerichte`, `/kategorien/antipasti`, `/kategorien/salami-dauerwurst` | `/kategorien/suppen-konserven` |
| P1 | schinken und pasteten servieren | Servieren, Kombinieren und Anrichten | `/rezepte-und-wissen/schinken-pasteten-servieren` | `/kategorien/schinken-pasteten`, `/kategorien/kaese`, `/kategorien/antipasti`, `/kategorien/salami-dauerwurst` | `/kategorien/schinken-pasteten` |
| P1 | brotzeit ideen salami käse antipasti | Ideen für Alltag, Gäste und Vorrat | `/rezepte-und-wissen/brotzeit-ideen-salami-kaese-antipasti` | `/kategorien/salami-dauerwurst`, `/kategorien/kaese`, `/kategorien/antipasti`, `/kategorien/hausmacher-wurst` | `/kategorien/salami-dauerwurst` |

## Weitere Artikelideen

| Priorität | Keyword | Suchintention | Ziel-URL | Interne Linkziele | CTA-Zielseite |
|---|---|---|---|---|---|
| P2 | feinkostplatte planen | Kalte Platte für Gäste planen | `/rezepte-und-wissen/feinkostplatte-planen` | `/kategorien/antipasti`, `/kategorien/kaese`, `/kategorien/schinken-pasteten`, `/kategorien/salami-dauerwurst` | `/sortiment` |
| P2 | grillbuffet beilagen feinkost | Grillabend und Buffet kombinieren | `/rezepte-und-wissen/grillbuffet-feinkost-beilagen` | `/kategorien/grill-saison`, `/kategorien/antipasti`, `/kategorien/fertiggerichte`, `/kategorien/kaese` | `/kategorien/grill-saison` |
| P2 | suppen und konserven vorrat | Vorratsküche und schnelle Mahlzeiten | `/rezepte-und-wissen/suppen-konserven-vorrat` | `/kategorien/suppen-konserven`, `/kategorien/fertiggerichte`, `/kategorien/grossgebinde` | `/kategorien/suppen-konserven` |
| P2 | großgebinde für vereine planen | Mengenplanung für Vereine und Gruppen | `/rezepte-und-wissen/grossgebinde-vereine-planen` | `/kategorien/grossgebinde`, `/kategorien/fertiggerichte`, `/kategorien/suppen-konserven`, `/kategorien/hausmacher-wurst` | `/kategorien/grossgebinde` |
| P3 | antipasti und käse kombinieren | Kombinationsratgeber für Platten | `/rezepte-und-wissen/antipasti-kaese-kombinieren` | `/kategorien/antipasti`, `/kategorien/kaese`, `/kategorien/salami-dauerwurst` | `/kategorien/antipasti` |
| P3 | fertiggerichte hochwertig servieren | Praktische Servierideen für schnelle Küche | `/rezepte-und-wissen/fertiggerichte-servieren` | `/kategorien/fertiggerichte`, `/kategorien/antipasti`, `/kategorien/kaese`, `/kategorien/suppen-konserven` | `/kategorien/fertiggerichte` |

## Hub-Struktur

- Hub-Seite: `/rezepte-und-wissen`
- Topische Cluster:
  - Feinkostplatten und Antipasti
  - Käse, Schinken, Pasteten und kalte Platten
  - Brotzeit und Alltag
  - Gäste, Buffet und Grillabend
  - Vorrat, Suppen, Konserven und Fertiggerichte
  - Großgebinde, Vereine und Gastronomie

## Technische Umsetzung

- Neue Datenquelle: `lib/content-hub-data.ts`
- Neue dynamische Route: `app/rezepte-und-wissen/[slug]/page.tsx`
- Hub-Übersicht erweitert: `app/rezepte-und-wissen/page.tsx`
- Sitemap erweitert: `app/sitemap.xml/route.ts`

## Nächste empfohlene Ausbaustufe

- P2-Artikel ergänzen und untereinander stärker verlinken.
- Artikel mit echten Produktdaten, Bildern oder Shop-Kategorien anreichern, sobald diese strukturiert verfügbar sind.
- Search Console nach Impressionen für Longtail-Anfragen auswerten und Titles/Descriptions nach CTR optimieren.
