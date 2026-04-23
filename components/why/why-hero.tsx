import { PageHero } from "@/components/ui/page-hero";

export function WhyHero() {
  return (
    <PageHero
      eyebrow="Warum World of Gourmet?"
      title="Feinkost aus Fachhandelsblick, ruhig und bewusst ausgewählt"
      description="World of Gourmet macht eine ausgewählte Produktlinie aus dem Fachhandels- und Großhandelsumfeld direkt für Endkunden zugänglich."
      mediaLabel="Brotzeit mit Salami, Käse, Antipasti und Brot"
      imageSrc="/images/anwendungsbereiche/brotzeit.jpeg"
      primaryCta={{ href: "/sortiment", label: "Kategorien ansehen" }}
      secondaryCta={{ href: "https://worldofgourmet.de", label: "Zum Onlineshop" }}
    />
  );
}
