import Image from "next/image";
import Link from "next/link";

export function RegionalServiceSection() {
  return (
    <section className="border-y border-[#8ba631]/45 bg-[#171817] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.58fr_0.42fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gourmet-copper">
            Regionaler Service
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight text-gourmet-paper sm:text-5xl">
            Vertrauen entsteht auch durch planbare Lieferung und Abholung
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-gourmet-muted sm:text-lg">
            World of Gourmet Regional ergaenzt den Onlineshop um regionale
            Lebensmittel Lieferung, gekuehlten Transport und Abholung im
            Grosshandel. Fuer Gastronomie, Firmen, Feiern und Events zaehlt dabei
            nicht nur das Sortiment, sondern auch klare Terminabstimmung,
            Kuehlkette und verlaessliche Warenverfuegbarkeit.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/regional" className="wog-btn wog-btn-primary font-bold">
              Regionales Angebot ansehen
            </Link>
            <Link href="/regional#faq" className="wog-btn wog-btn-secondary font-bold">
              Fragen zur Lieferung
            </Link>
          </div>
        </div>

        <Link
          href="/regional"
          className="group relative min-h-[280px] overflow-hidden rounded-[8px] border border-white/10 bg-black md:min-h-[360px]"
          aria-label="World of Gourmet Regional ansehen"
        >
          <Image
            src="/images/regional/abholung-im-lager.jpeg"
            alt="Vorbereitete Ware fuer regionale Lebensmittel Abholung im Grosshandel"
            fill
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <p className="absolute bottom-5 left-5 right-5 text-lg font-bold text-white">
            Lieferung nach PLZ-Pruefung oder vorbereitete Lagerabholung
          </p>
        </Link>
      </div>
    </section>
  );
}
