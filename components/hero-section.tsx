"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { categoryPages } from "@/lib/category-page-data";

const slides = categoryPages.filter((category) => category.slug !== "grossgebinde");

const shoppingPaths = [
  { href: "/kategorien/salami-dauerwurst", label: "Salami online kaufen" },
  { href: "/kategorien/antipasti", label: "Antipasti für Platte und Buffet" },
  { href: "/kategorien/hausmacher-wurst", label: "Hausmacher Wurst entdecken" },
  { href: "/kategorien/fertiggerichte", label: "Fertiggerichte online bestellen" }
];

const heroPlaceholders: Record<string, string> = {
  antipasti: "#51463f",
  "salami-dauerwurst": "#40332e",
  "grill-saison": "#4f4539",
  "hausmacher-wurst": "#463933",
  "schinken-pasteten": "#494038",
  "suppen-konserven": "#3b4035",
  fertiggerichte: "#423b36",
  kaese: "#4b453a"
};

function svgBlurDataURL(color: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'><rect width='16' height='9' fill='${color}'/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = slides[activeIndex];
  const activeHref = `/kategorien/${activeSlide.slug}`;
  const nextIndex = useMemo(
    () => (activeIndex + 1) % slides.length,
    [activeIndex]
  );
  const blurDataURL = svgBlurDataURL(
    heroPlaceholders[activeSlide.slug] ?? "#3a3a3a"
  );

  function goToSlide(index: number) {
    setActiveIndex(index);
  }

  function goToPrevious() {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function goToNext() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-[#8ba631]/70 bg-gourmet-black pt-28 sm:pt-20">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{ backgroundColor: heroPlaceholders[activeSlide.slug] ?? "#3a3a3a" }}
        />
        <Image
          key={activeSlide.slug}
          src={activeSlide.imageSrc}
          alt={activeSlide.title}
          fill
          priority={activeIndex === 0}
          placeholder="blur"
          blurDataURL={blurDataURL}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,19,17,0.9)_0%,rgba(18,19,17,0.78)_34%,rgba(18,19,17,0.34)_68%,rgba(18,19,17,0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,17,0.18)_0%,rgba(18,19,17,0.1)_38%,rgba(18,19,17,0.8)_100%)]" />
      </div>

      <Container className="relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.36fr)] lg:items-end">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-[10px] border border-[#8ba631]/70 bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gourmet-copper">
              World of Gourmet
            </div>

            <h1 className="mt-7 max-w-4xl text-balance font-serif text-4xl leading-[1.02] text-gourmet-paper sm:text-5xl lg:text-7xl">
              Feinkost online kaufen für Brotzeit, Gäste, Buffet und Vorrat
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gourmet-bone/95 sm:text-xl">
              Entdecken Sie Salami, Antipasti, Hausmacher Wurst, Käse und
              Fertiggerichte als klar eingeordnete Auswahl für konkrete
              Einkaufsanlässe, Feinkostplatten und planbare Mahlzeiten.
            </p>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-gourmet-muted">
              Beliebte Einstiege: Salami für Brotzeit, Antipasti für Platte und
              Buffet, Hausmacher Leberwurst für rustikale Auswahl und
              Fertiggerichte für Vorrat und Alltag.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/sortiment" className="wog-btn wog-btn-primary sm:min-w-52">
                Feinkost online entdecken
              </Link>
              <Link
                href="/rezepte-und-wissen/antipasti-platte"
                className="wog-btn wog-btn-secondary sm:min-w-52"
              >
                Antipasti Platte planen
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gourmet-bone/90">
              {shoppingPaths.map((path) => (
                <Link key={path.href} href={path.href} className="wog-text-link">
                  {path.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="wog-surface-strong hidden p-6 lg:block">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gourmet-copper">
              Im Fokus
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-gourmet-paper">
              {activeSlide.name}
            </h2>
            <p className="mt-4 text-sm leading-7 text-gourmet-muted">
              {activeSlide.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={activeHref} className="wog-btn wog-btn-secondary min-h-11 px-4">
                Kategorie ansehen
              </Link>
              <button
                type="button"
                onClick={goToNext}
                className="wog-btn wog-btn-secondary min-h-11 px-4"
                aria-label="Nächste Kategorie"
              >
                Weiter
              </button>
            </div>
            <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gourmet-copper">
              Als Nächstes: {slides[nextIndex].name}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gourmet-copper">
              Kategorien im Überblick
            </p>
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={goToPrevious}
                className="wog-btn wog-btn-secondary min-h-10 px-3"
                aria-label="Vorherige Kategorie"
              >
                Zurück
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="wog-btn wog-btn-secondary min-h-10 px-3"
                aria-label="Nächste Kategorie"
              >
                Weiter
              </button>
            </div>
          </div>

          <nav aria-label="Kategorien Slider Navigation" className="overflow-hidden">
            <div className="flex snap-x gap-3 overflow-x-auto pb-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`wog-surface-soft wog-surface-interactive min-w-[15rem] snap-start rounded-[14px] p-4 text-left sm:min-w-[16rem] ${
                    index === activeIndex
                      ? "border-[#8ba631]/32 bg-gourmet-ink/92 text-gourmet-paper shadow-[0_20px_42px_rgba(0,0,0,0.18)]"
                      : "border-white/10 bg-gourmet-black/40 text-gourmet-bone/88 hover:bg-gourmet-ink/72"
                  }`}
                  aria-pressed={index === activeIndex}
                >
                  <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gourmet-copper">
                    {slide.eyebrow}
                  </p>
                  <p className="mt-2 font-serif text-xl leading-tight">
                    {slide.name}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-gourmet-muted">
                    {slide.description}
                  </p>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </Container>
    </section>
  );
}
