import { PageHero } from "@/components/ui/page-hero";

export function SortimentHero() {
  return (
    <PageHero
      eyebrow="Sortiment"
      title="Feinkost und Spezialitäten nach professioneller Auswahl"
      description="Das Sortiment bündelt Lebensmittel für Zuhause, Gäste, Buffet, Vorrat und größere Mengen: klar gegliedert, fachlich eingeordnet und direkt online bestellbar."
      mediaLabel="Feinkost-Buffet mit Antipasti, Käse, Wurst und Brot"
      imageSrc="/images/anwendungsbereiche/buffet.jpeg"
      primaryCta={{ href: "#sortimentwelten", label: "Kategorien ansehen" }}
      secondaryCta={{ href: "https://worldofgourmet.de", label: "Zum Onlineshop" }}
    />
  );
}
