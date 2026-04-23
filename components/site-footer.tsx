import Image from "next/image";
import Link from "next/link";
import { InstagramLink } from "@/components/instagram-link";
import { ShopLink } from "@/components/shop-link";
import { Container } from "@/components/ui/container";
import { categoryPages } from "@/lib/category-page-data";

const pageLinks = [
  { href: "/", label: "Startseite" },
  { href: "/sortiment", label: "Sortiment" },
  { href: "/#empfehlungen", label: "Einkaufsanlässe" },
  { href: "/rezepte-und-wissen", label: "Rezepte & Wissen" },
  { href: "/warum", label: "Warum World of Gourmet" },
  { href: "/faq", label: "FAQ" },
  { href: "/rechtliches", label: "Rechtliches" }
];

const occasionLinks = [
  { href: "/fuer-die-brotzeit", label: "Für die Brotzeit" },
  { href: "/fuer-gaeste-und-buffet", label: "Für Gäste & Buffet" },
  { href: "/#fuer-den-vorrat", label: "Für den Vorrat" },
  { href: "/#fuer-vereine-und-gastronomie", label: "Für Vereine & Gastronomie" }
];

const legalLinks = [
  { href: "/rechtliches", label: "Rechtliches" },
  { href: "/rechtliches/impressum", label: "Impressum" },
  { href: "/rechtliches/datenschutz", label: "Datenschutz" },
  { href: "/rechtliches/agb", label: "AGB" },
  { href: "/rechtliches/widerrufsrecht", label: "Widerruf" },
  { href: "/faq/kontakt", label: "Kontakt" }
];

const footerCategories = categoryPages;

export function SiteFooter() {
  return (
    <footer className="border-t border-[#8ba631]/70 bg-gourmet-black">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 xl:grid-cols-[0.9fr_0.55fr_0.7fr_1.35fr] xl:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-[8px] border border-[#8ba631]/75 bg-gourmet-paper">
                <Image
                  src="/images/brand/logo worldofgourmet2.png"
                  alt="Logo von World of Gourmet"
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              </span>
              <span>
                <span className="block font-serif text-xl leading-none text-gourmet-paper">
                  World of Gourmet
                </span>
                <span className="mt-1 block text-xs uppercase text-gourmet-muted">
                  Feinkost aus fachlicher Auswahl
                </span>
              </span>
            </Link>
            <p className="mt-7 max-w-xl text-sm leading-7 text-gourmet-muted">
              World of Gourmet macht eine bewusst ausgewählte Produktlinie aus
              dem Großhandelsumfeld direkt für Endkunden zugänglich: Feinkost,
              Wurstwaren, Käse, Fertiggerichte und Vorrat für nachvollziehbare
              Einkaufsanlässe.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-gourmet-muted">
              Verbindliche Angaben zu Anbieter, Kontakt, Bestellung und Service
              finden Sie im Onlineshop. Diese Website hilft bei Auswahl,
              Verwendung und Orientierung.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ShopLink showLabel />
              <div className="flex items-center gap-3">
                <InstagramLink />
                <span className="text-sm text-gourmet-muted">Auf Instagram folgen</span>
              </div>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="wog-surface-soft p-6">
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Seiten
            </p>
            <div className="grid gap-3 text-sm text-gourmet-muted">
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition duration-300 hover:text-gourmet-paper"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Einkaufsanlässe" className="rounded-[8px] border border-[#8ba631]/75 bg-gourmet-ink/60 p-6">
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              Einkaufsanlässe
            </p>
            <div className="grid gap-3 text-sm text-gourmet-muted">
              {occasionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition duration-300 hover:text-gourmet-paper"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="wog-surface-soft p-6 sm:p-7">
            <div className="mb-7 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-md">
                <p className="text-xs font-semibold uppercase text-gourmet-copper">
                  Direkt einkaufen
                </p>
                <p className="mt-2 text-sm leading-6 text-gourmet-muted">
                  Schnell zu den kuratierten Shop-Kategorien.
                </p>
              </div>
              <a
                href="https://worldofgourmet.de"
                className="w-fit rounded-[8px] border border-[#8ba631]/75 px-4 py-2 text-sm font-semibold text-gourmet-copper transition duration-300 hover:border-[#8ba631] hover:text-gourmet-paper"
              >
                Onlineshop öffnen
              </a>
            </div>
            <div className="grid gap-3 text-sm text-gourmet-muted sm:grid-cols-2 lg:grid-cols-3">
              {footerCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/kategorien/${category.slug}`}
                  className="rounded-[10px] border border-white/10 bg-gourmet-black/20 px-4 py-3 transition duration-300 hover:border-[#8ba631]/28 hover:bg-gourmet-black/28 hover:text-gourmet-paper"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-[#8ba631]/70 pt-6 text-xs text-gourmet-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© World of Gourmet</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition duration-300 hover:text-gourmet-paper"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
