import { CtaLink } from "@/components/cta-link";
import { SectionShell } from "@/components/ui/section-shell";

type CtaSectionProps = {
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  buttonLabel: string;
  asideTitle?: string;
  asideText?: string;
  frameColor?: "green";
};

export function CtaSection({
  eyebrow,
  title,
  text,
  href,
  buttonLabel,
  asideTitle = "World of Gourmet",
  asideText = "Feinkost und Spezialitäten aus fachlich begründeter Auswahl."
}: CtaSectionProps) {
  const frameClass = "border-[#8ba631]/75";
  const dividerClass = "border-[#8ba631]/70";

  return (
    <SectionShell tone="black">
      <div className={`wog-surface-strong overflow-hidden ${frameClass}`}>
        <div className="grid lg:grid-cols-[0.62fr_0.38fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
              {eyebrow}
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gourmet-muted">
              {text}
            </p>
            <div className="mt-9">
              <CtaLink
                href={href}
                className="border-[#8ba631] hover:border-[#8ba631]"
              >
                {buttonLabel}
              </CtaLink>
            </div>
          </div>

          <div className={`border-t ${dividerClass} bg-gourmet-charcoal/88 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-14`}>
            <p className="text-sm uppercase text-gourmet-copper">
              {asideTitle}
            </p>
            <p className="mt-8 font-serif text-3xl leading-tight text-gourmet-paper">
              {asideText}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
