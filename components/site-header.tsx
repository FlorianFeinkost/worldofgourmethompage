"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { InstagramLink } from "@/components/instagram-link";
import { ShopLink } from "@/components/shop-link";
import { Container } from "@/components/ui/container";
import { categoryPages } from "@/lib/category-page-data";

const mainCategories = categoryPages.filter(
  (category) => category.slug !== "grossgebinde"
);

const occasionLinks = [
  { href: "/fuer-die-brotzeit", label: "Für die Brotzeit" },
  { href: "/fuer-gaeste-und-buffet", label: "Für Gäste & Buffet" },
  { href: "/#fuer-den-vorrat", label: "Für den Vorrat" },
  { href: "/#fuer-vereine-und-gastronomie", label: "Für Vereine & Gastronomie" }
];

const primaryLinks: Array<{
  href: string;
  label: string;
  emphasized?: boolean;
}> = [
  { href: "/", label: "Startseite" },
  { href: "/rezepte-und-wissen", label: "Rezepte & Wissen" },
  { href: "/warum", label: "Warum" },
  { href: "/faq", label: "FAQ" },
  { href: "/rechtliches", label: "Rechtliches" }
] as const;

export function SiteHeader() {
  const closeParentMenu = (event: MouseEvent<HTMLElement>) => {
    const parentMenu = event.currentTarget.closest("details");

    if (parentMenu) {
      parentMenu.open = false;
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-gourmet-black/[0.88] backdrop-blur-xl">
      <Container className="flex min-h-[4.75rem] items-center justify-between gap-5 py-3">
        <Link href="/" className="group flex items-center gap-3.5">
          <span className="relative h-12 w-12 overflow-hidden rounded-[10px] border border-white/12 bg-gourmet-paper transition-[border-color,box-shadow,transform] duration-200 ease-out group-hover:border-[#8ba631]/28">
            <Image
              src="/images/brand/logo worldofgourmet2.png"
              alt="Logo von World of Gourmet"
              fill
              sizes="48px"
              className="object-contain p-1"
              priority
            />
          </span>
          <span>
            <span className="block font-serif text-xl leading-none text-gourmet-paper">
              World of Gourmet
            </span>
            <span className="mt-1 hidden text-[0.68rem] uppercase tracking-[0.14em] text-gourmet-muted sm:block">
              Feinkost online entdecken
            </span>
          </span>
        </Link>

        <details className="group relative lg:hidden">
          <summary className="wog-btn wog-btn-secondary min-h-11 cursor-pointer list-none px-4 [&::-webkit-details-marker]:hidden">
            Menü
            <span className="wog-nav-trigger-icon text-base leading-none">
              v
            </span>
          </summary>
          <nav
            aria-label="Mobile Hauptnavigation"
            className="wog-mobile-panel absolute right-0 top-[calc(100%+0.85rem)] w-[min(20rem,calc(100vw-2rem))] overflow-hidden"
          >
            <Link
              href="/sortiment"
              onClick={closeParentMenu}
              className="wog-mobile-link border-b border-white/8"
            >
              Sortiment
            </Link>
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeParentMenu}
                className={`wog-mobile-link border-b border-white/8 ${
                  link.emphasized ? "wog-mobile-link-active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            {mainCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/kategorien/${category.slug}`}
                onClick={closeParentMenu}
                className="wog-mobile-link border-b border-white/8 py-3.5"
              >
                {category.name}
              </Link>
            ))}
            <Link
              href="/#empfehlungen"
              onClick={closeParentMenu}
              className="wog-mobile-link wog-mobile-link-active border-b border-white/8"
            >
              Einkaufsanlässe
            </Link>
            {occasionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeParentMenu}
                className="wog-mobile-link border-b border-white/8 py-3.5"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://worldofgourmet.de"
              onClick={closeParentMenu}
              className="wog-mobile-link wog-mobile-link-active border-b border-white/8"
            >
              Onlineshop öffnen
            </a>
            <a
              href="https://www.instagram.com/worldofgourmet.de"
              onClick={closeParentMenu}
              className="wog-mobile-link"
            >
              Instagram
            </a>
          </nav>
        </details>

        <nav
          aria-label="Hauptnavigation"
          className="hidden shrink-0 items-center gap-x-4 text-sm text-gourmet-muted lg:flex xl:gap-x-5"
        >
          {primaryLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`wog-nav-link ${
                link.emphasized ? "wog-nav-link-active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className="wog-nav-trigger cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              Sortiment
              <span className="wog-nav-trigger-icon">v</span>
            </summary>
            <div className="wog-nav-panel absolute left-0 top-[calc(100%+0.95rem)] grid w-72 gap-1 p-2">
              <Link
                href="/sortiment"
                onClick={closeParentMenu}
                className="wog-nav-panel-link wog-nav-panel-link-active"
              >
                Sortiment Übersicht
              </Link>
              {mainCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/kategorien/${category.slug}`}
                  onClick={closeParentMenu}
                  className="wog-nav-panel-link py-2.5"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </details>
          <details className="group relative">
            <summary className="wog-nav-trigger cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              Einkaufsanlässe
              <span className="wog-nav-trigger-icon">v</span>
            </summary>
            <div className="wog-nav-panel absolute left-0 top-[calc(100%+0.95rem)] grid w-72 gap-1 p-2">
              <Link
                href="/#empfehlungen"
                onClick={closeParentMenu}
                className="wog-nav-panel-link wog-nav-panel-link-active"
              >
                Einkaufsanlässe Übersicht
              </Link>
              {occasionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeParentMenu}
                  className="wog-nav-panel-link py-2.5"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
          {primaryLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="wog-nav-link"
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-1 flex items-center gap-2 pl-2">
            <ShopLink className="h-10 px-3" />
            <InstagramLink className="h-10 w-10" />
          </div>
        </nav>
      </Container>
    </header>
  );
}
