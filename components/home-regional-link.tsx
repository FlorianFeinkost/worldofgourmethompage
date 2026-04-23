import Image from "next/image";
import Link from "next/link";

export function HomeRegionalLink() {
  return (
    <section className="border-b border-[#8ba631]/45 bg-[#171817] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.55fr_0.45fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gourmet-copper">
            World of Gourmet Regional
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight text-gourmet-paper sm:text-5xl">
            Regionale Lebensmittel Lieferung und Abholung im Grosshandel
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-gourmet-muted sm:text-lg">
            Fuer Feiern, Events, Firmen und Gastronomie bietet World of Gourmet
            zusaetzlich regionale Lebensmittel Lieferung im definierten
            Liefergebiet an. Nach PLZ-Pruefung liefern wir gekuehlt ab 150 EUR
            Bestellwert oder stellen Ware zur Abholung im Lebensmittel-
            Grosshandel bereit.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/regional" className="wog-btn wog-btn-primary font-bold">
              Regionales Angebot ansehen
            </Link>
            <Link href="/regional#lieferung" className="wog-btn wog-btn-secondary font-bold">
              Liefergebiet pruefen
            </Link>
          </div>
        </div>

        <Link
          href="/regional"
          className="group wog-panel relative min-h-[280px] overflow-hidden bg-black md:min-h-[360px]"
          aria-label="Zur Seite Regionale Lebensmittel Lieferung"
        >
          <Image
            src="/images/regional/kühltransporter.jpeg"
            alt="Kuehlfahrzeug fuer regionale Lebensmittel Lieferung von World of Gourmet"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="wog-image-hover object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <p className="absolute bottom-5 left-5 right-5 text-lg font-bold text-white">
            Gekuehlte Lieferung, Lagerabholung und planbare Mengen
          </p>
        </Link>
      </div>
    </section>
  );
}
