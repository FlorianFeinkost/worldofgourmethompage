import { SectionShell } from "@/components/ui/section-shell";
import type { SortimentUseCase } from "@/lib/sortiment-data";

type SortimentUseCasesProps = {
  useCases: SortimentUseCase[];
};

export function SortimentUseCases({ useCases }: SortimentUseCasesProps) {
  return (
    <SectionShell tone="black">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            Einkaufsanlässe
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            Für Zuhause, Gäste und größere Mengen
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-gourmet-muted">
            Wählen Sie die Produktbereiche nach dem Anlass, für den Sie
            einkaufen.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {useCases.map((item, index) => (
            <article
              key={item.title}
              className="min-h-64 rounded-[8px] border border-gourmet-line bg-gourmet-ink p-7 transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-[8px] border border-[#8ba631]/75 bg-gourmet-copper/10 px-3 py-1 text-xs uppercase text-gourmet-copper">
                  {item.label}
                </span>
                <span className="font-serif text-3xl text-gourmet-paper/20">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-12 font-serif text-2xl leading-tight text-gourmet-paper">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
