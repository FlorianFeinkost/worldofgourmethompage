import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import type { SortimentGuideGroup } from "@/lib/sortiment-data";

type SortimentGuideProps = {
  groups: SortimentGuideGroup[];
};

export function SortimentGuide({ groups }: SortimentGuideProps) {
  return (
    <SectionShell tone="charcoal" bordered>
      <SectionHeading
        eyebrow="Schnellauswahl"
        title="Beliebte Einkaufsbereiche auf einen Blick"
        description="Nutzen Sie diese Übersicht, wenn Sie noch nicht genau wissen, welche Kategorie am besten passt."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {groups.map((group) => (
          <article
            key={group.title}
            className="rounded-[8px] border border-gourmet-line bg-gourmet-black/[0.46] p-7"
          >
            <h2 className="font-serif text-2xl leading-tight text-gourmet-paper">
              {group.title}
            </h2>
            <div className="mt-8 grid gap-3">
              {group.items.map((item) => (
                <p
                  key={item}
                  className="rounded-[8px] border border-[#8ba631]/70 bg-gourmet-paper/5 px-4 py-3 text-sm text-gourmet-muted"
                >
                  {item}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
