# Bildverzeichnis

Dieses Verzeichnis ist fuer alle statischen Bilder der Website gedacht. Dateien in `public` sind in Next.js direkt ueber den Browser erreichbar.

Beispiel:

```tsx
<Image src="/images/hero/startseite.jpg" alt="..." width={1600} height={1000} />
```

## Struktur

- `brand/` - Logo, Markenassets, Siegel oder wiederkehrende grafische Elemente
- `hero/` - grosse Hero- und Seitenkopfbilder
- `categories/` - Kategorie-Bilder fuer Antipasti, Wurstwaren, Konserven usw.
- `products/` - spaetere Produktbilder aus dem Sortiment oder JTL-Shop
- `content/` - redaktionelle Bilder, Anwendungsbereiche, Vertrauensbloecke

Empfehlung: Bilder sprechend benennen, z. B. `antipasti-platte.jpg` statt `IMG_1234.jpg`.
