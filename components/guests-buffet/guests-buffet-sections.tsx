import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import type {
  GuestsBuffetCategoryTeaser,
  GuestsBuffetHighlight,
  GuestsBuffetPageContent,
  GuestsBuffetPlanningPoint,
  GuestsBuffetSelection,
  GuestsBuffetScenario,
  GuestsBuffetTrustPoint
} from "@/lib/guests-buffet-data";

export function GuestsBuffetIntro({
  intro,
  highlights
}: {
  intro: GuestsBuffetPageContent["intro"];
  highlights: GuestsBuffetHighlight[];
}) {
  return (
    <SectionShell tone="black" withLine>
      <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase text-gourmet-copper">
            {intro.eyebrow}
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.08] text-gourmet-paper sm:text-5xl">
            {intro.title}
          </h2>
          <div className="mt-6 grid max-w-xl gap-5 text-base leading-8 text-gourmet-muted">
            {intro.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {highlights.map((highlight, index) => (
            <article
              key={highlight.title}
              className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-7"
            >
              <div className="flex gap-5">
                <span className="mt-1 text-xs font-semibold uppercase text-gourmet-copper">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-gourmet-paper">
                    {highlight.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gourmet-muted">
                    {highlight.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function GuestsBuffetSelection({
  selection
}: {
  selection: GuestsBuffetSelection;
}) {
  return (
    <SectionShell tone="charcoal" bordered>
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <SectionHeading
          eyebrow={selection.eyebrow}
          title={selection.title}
          description={selection.intro}
          align="left"
        />

        <div className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase text-gourmet-copper">
            Typische Komponenten
          </p>
          <ul className="mt-7 grid gap-3 text-sm leading-7 text-gourmet-muted sm:grid-cols-2">
            {selection.bullets.map((item) => (
              <li
                key={item}
                className="rounded-[8px] border border-[#8ba631]/65 bg-gourmet-paper/5 px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-sm leading-7 text-gourmet-muted">
            {selection.conclusion}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

export function GuestsBuffetCategoryGrid({
  categories
}: {
  categories: GuestsBuffetCategoryTeaser[];
}) {
  return (
    <SectionShell id="kategorien" tone="ink" bordered>
      <SectionHeading
        eyebrow="Kategorien"
        title="Passende Kategorien für Gäste und Buffet"
        description="Wählen Sie die Produktbereiche, die zu Ihrem Anlass passen, und kombinieren Sie kalte Spezialitäten mit warmen Ergänzungen."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <article
            key={category.href}
            className="group overflow-hidden rounded-[8px] border border-gourmet-line bg-gourmet-black transition duration-300 hover:-translate-y-1 hover:border-gourmet-copper/70"
          >
            <div className="relative min-h-60 overflow-hidden">
              <ResponsiveImage
                src={category.imageSrc}
                alt={`${category.name}: ${category.description}`}
                sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,36,36,0.66),rgba(36,36,36,0.08))]" />
            </div>
            <div className="p-7">
              <p className="mb-4 inline-flex rounded-[8px] border border-[#8ba631]/75 bg-gourmet-paper/5 px-3 py-1 text-xs uppercase text-gourmet-bone">
                {category.eyebrow}
              </p>
              <h3 className="font-serif text-3xl leading-tight text-gourmet-paper">
                {category.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-gourmet-muted">
                {category.description}
              </p>
              {category.bullets ? (
                <ul className="mt-5 grid gap-2 text-sm leading-7 text-gourmet-muted">
                  {category.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-gourmet-copper">
                        -
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {category.links ? (
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {category.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="border-b border-[#8ba631] pb-1 text-sm font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
              {!category.links ? (
                <Link
                  href={category.href}
                  className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#8ba631] pb-2 text-sm font-semibold text-gourmet-copper transition duration-300 group-hover:text-gourmet-paper"
                >
                  {category.ctaLabel}
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

export function GuestsBuffetScenarios({
  scenarios
}: {
  scenarios: GuestsBuffetPageContent["scenarios"];
}) {
  return (
    <SectionShell tone="black">
      <SectionHeading
        eyebrow={scenarios.eyebrow}
        title={scenarios.title}
        description={scenarios.description}
        align="left"
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {scenarios.items.map((scenario, index) => (
          <ScenarioCard key={scenario.title} scenario={scenario} index={index} />
        ))}
      </div>
    </SectionShell>
  );
}

function ScenarioCard({
  scenario,
  index
}: {
  scenario: GuestsBuffetScenario;
  index: number;
}) {
  return (
    <article className="min-h-72 rounded-[8px] border border-gourmet-line bg-gourmet-ink p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-[8px] border border-[#8ba631]/75 bg-gourmet-copper/10 px-3 py-1 text-xs uppercase text-gourmet-copper">
          {scenario.label}
        </span>
        <span className="font-serif text-3xl text-gourmet-paper/20">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-12 font-serif text-2xl leading-tight text-gourmet-paper">
        {scenario.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-gourmet-muted">
        {scenario.description}
      </p>
      <ul className="mt-6 grid gap-2 text-sm leading-7 text-gourmet-muted">
        {scenario.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span aria-hidden="true" className="text-gourmet-copper">
              -
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function GuestsBuffetPlanning({
  planning
}: {
  planning: GuestsBuffetPageContent["planning"];
}) {
  return (
    <SectionShell id="mengenhilfe" tone="charcoal" bordered>
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <SectionHeading
          eyebrow={planning.eyebrow}
          title={planning.title}
          description={planning.description}
          align="left"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {planning.points.map((point) => (
            <PlanningPoint key={point.title} point={point} />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function PlanningPoint({ point }: { point: GuestsBuffetPlanningPoint }) {
  return (
    <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/40 p-7">
      <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
        {point.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-gourmet-muted">
        {point.description}
      </p>
      {point.bullets ? (
        <ul className="mt-5 grid gap-2 text-sm leading-7 text-gourmet-muted">
          {point.bullets.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-gourmet-copper">
                -
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function GuestsBuffetTrust({
  trust
}: {
  trust: GuestsBuffetPageContent["trust"];
}) {
  return (
    <SectionShell tone="ink">
      <SectionHeading
        eyebrow={trust.eyebrow}
        title={trust.title}
        description={trust.description}
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {trust.points.map((point) => (
          <TrustPoint key={point.title} point={point} />
        ))}
      </div>
    </SectionShell>
  );
}

function TrustPoint({ point }: { point: GuestsBuffetTrustPoint }) {
  return (
    <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/45 p-7">
      <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
        {point.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-gourmet-muted">
        {point.description}
      </p>
    </article>
  );
}

export function GuestsBuffetFaq({
  faqs
}: {
  faqs: GuestsBuffetPageContent["faqs"];
}) {
  return (
    <SectionShell tone="black">
      <SectionHeading
        eyebrow="FAQ"
        title="Häufige Fragen zu Feinkost für Gäste"
        description="Antworten auf typische Fragen zur Auswahl, Vorbereitung und Zusammenstellung."
      />
      <div className="mx-auto mt-12 grid max-w-4xl gap-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-[8px] border border-gourmet-line bg-gourmet-ink p-6"
          >
            <summary className="cursor-pointer list-none font-serif text-xl text-gourmet-paper [&::-webkit-details-marker]:hidden">
              {faq.question}
            </summary>
            <p className="mt-4 text-sm leading-7 text-gourmet-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
