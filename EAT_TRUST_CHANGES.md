# E-E-A-T- und Trust-Änderungen

## Geprüfte Seiten und Bereiche

- Startseite: Hero, SEO-Intro, Trust-Bereich, Footer
- Warum World of Gourmet: Markenrolle, Auswahlkompetenz, Zielgruppen, Vertrauensargumente
- FAQ: Fragen zu Sortiment, Einkauf, Verwendung und Kategorien
- Kategorieseiten: Hero, Breadcrumbs, Intro, Produktbeispiele, Ratgeberblock, FAQ
- Footer und Navigation: Links zu Sortiment, FAQ, Warum-Seite, Impressum, Datenschutz und Kontakt

Lokale Routen für Kontakt oder Impressum sind im Projekt nicht vorhanden. Die bestehenden Links führen auf die entsprechenden Bereiche im angebundenen Onlineshop:

- `https://worldofgourmet.de/Kontakt`
- `https://worldofgourmet.de/Impressum`
- `https://worldofgourmet.de/Datenschutz`

## Umgesetzte Änderungen

### Startseite

- Der Trust-Bereich erklärt klarer, dass World of Gourmet die Online-Marke der Feinkostspezialisten AB GmbH ist.
- Die Auswahlkompetenz wird sachlicher beschrieben: fachliche Auswahl, nachvollziehbare Einsatzbereiche und keine beliebige Sortimentsbreite.
- Eine vorhandene Kundenstimme wurde transparenter eingebunden:
  - als einzelnes Kundenfeedback aus dem Shop-Kontext
  - ohne aggregiertes Bewertungsversprechen
  - ohne Review-Schema oder künstliche Bewertungsdaten
- Ein direkter Link zum Shop-Kontakt wurde ergänzt.

Betroffene Dateien:

- `components/trust-section.tsx`
- `lib/homepage-data.ts`

### Warum World of Gourmet

- Ein neuer Transparenz-Abschnitt erklärt:
  - wie Auswahlentscheidungen eingeordnet werden
  - warum Verwendung, Anlass und Verständlichkeit wichtiger sind als reine Sortimentsbreite
  - wo verbindliche Anbieter-, Kontakt-, Liefer- und Serviceinformationen gepflegt werden
- Kontakt und Impressum sind sichtbar verlinkt, ohne lokale Seiten vorzutäuschen.

Betroffene Dateien:

- `app/warum/page.tsx`
- `components/why/transparency-section.tsx`
- `lib/why-data.ts`

### FAQ

- Ein neuer Trust-/Serviceblock oberhalb der FAQ erklärt:
  - wer hinter dem Shop steht
  - wo Anbieterangaben zu finden sind
  - wie Nutzer bei Fragen vor dem Kauf Kontakt aufnehmen
  - dass Liefer-, Preis- und Produktinformationen im Shop maßgeblich sind

Betroffene Datei:

- `app/faq/page.tsx`

### Kategorieseiten

- Jede Kategorie-Landingpage erhält einen dezenten Trust-Block unterhalb des Hero-Bereichs.
- Der Block stärkt:
  - fachlich kuratierte Auswahl
  - konkrete Einsatzbereiche und Anlässe
  - interne Links zu Warum-Seite und FAQ
- Die Formulierungen bleiben allgemein genug für alle Kategorien, aber greifen den jeweiligen Kategorienamen dynamisch auf.

Betroffene Datei:

- `app/kategorien/[slug]/page.tsx`

### Footer

- Der Footer erklärt transparenter, dass verbindliche Angaben zu Anbieter, Kontakt, Bestellung und Service im Onlineshop liegen.
- Die bestehenden Links zu Impressum, Datenschutz und Kontakt bleiben erhalten.

Betroffene Datei:

- `components/site-footer.tsx`

## Warum diese Änderungen sinnvoll sind

- E-E-A-T wird gestärkt, weil Anbieter, Auswahlkompetenz und Servicewege sichtbarer werden.
- Nutzer erhalten mehr Orientierung, ohne mit übertriebenen Qualitätsversprechen konfrontiert zu werden.
- Die interne Verlinkung zu Trust-Seiten wird gestärkt.
- Die Conversion wird nicht erschwert, weil Kontakt- und Shop-Links direkt erreichbar bleiben.
- Rechtliche und servicebezogene Aussagen bleiben transparent, da keine nicht belegten Lieferzeiten, Herkunftsdaten oder Bewertungsdurchschnitte ergänzt wurden.

## Bewusst nicht umgesetzt

- Kein Fake-Review-Markup und kein aggregiertes Bewertungs-Schema, weil keine belastbaren Bewertungsdaten im Projekt vorhanden sind.
- Keine konkreten Lieferzeit- oder Serviceversprechen, weil diese Informationen nicht lokal im Projekt gepflegt werden.
- Keine lokalen Kontakt- oder Impressumseiten, weil das Projekt bereits auf die entsprechenden Shop-Seiten verweist.

## Offene Punkte und Annahmen

- Annahme: `worldofgourmet.de/Kontakt`, `/Impressum` und `/Datenschutz` sind die verbindlichen Shop-Seiten.
- Empfehlung: Wenn echte Produktbewertungen, Lieferinformationen oder Herkunftsdaten verfügbar sind, sollten diese strukturiert aus den Shop-Daten übernommen werden.
- Empfehlung: Eine lokale Kontakt- oder Service-Seite kann sinnvoll sein, wenn redaktioneller Content und Shop künftig stärker zusammengeführt werden.
