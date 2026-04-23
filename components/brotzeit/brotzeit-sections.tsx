import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import type {
  BrotzeitCategoryTeaser,
  BrotzeitHighlight,
  BrotzeitPageContent,
  BrotzeitSelectionPoint,
  BrotzeitScenario,
  BrotzeitTrustPoint
} from "@/lib/brotzeit-data";

export function BrotzeitIntro({
  intro,
  highlights
}: {
  intro: BrotzeitPageContent["intro"];
  highlights: BrotzeitHighlight[];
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

export function BrotzeitCategoryGrid({
  categories
}: {
  categories: BrotzeitCategoryTeaser[];
}) {
  return (
    <SectionShell id="kategorien" tone="ink" bordered>
      <SectionHeading
        eyebrow="Kategorien"
        title="Passende Kategorien für die Brotzeit"
        description="Käse, Wurstwaren, Schinken, Pasteten und Antipasti decken die wichtigsten Bausteine einer herzhaften Brotzeit ab."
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
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

export function BrotzeitScenarios({
  scenarios
}: {
  scenarios: BrotzeitPageContent["scenarios"];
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
  scenario: BrotzeitScenario;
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
    </article>
  );
}

export function BrotzeitSelection({
  selection
}: {
  selection: BrotzeitPageContent["selection"];
}) {
  return (
    <SectionShell id="auswahlhilfe" tone="charcoal" bordered>
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow={selection.eyebrow}
            title={selection.title}
            description={selection.description}
            align="left"
          />
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
            {selection.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-[#8ba631] pb-1 text-sm font-semibold text-gourmet-copper transition duration-300 hover:text-gourmet-paper"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {selection.points.map((point) => (
            <SelectionPoint key={point.title} point={point} />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function SelectionPoint({ point }: { point: BrotzeitSelectionPoint }) {
  return (
    <article className="rounded-[8px] border border-gourmet-line bg-gourmet-black/40 p-7">
      <h3 className="font-serif text-2xl leading-tight text-gourmet-paper">
        {point.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-gourmet-muted">
        {point.description}
      </p>
    </article>
  );
}

export function BrotzeitTrust({
  trust
}: {
  trust: BrotzeitPageContent["trust"];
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

function TrustPoint({ point }: { point: BrotzeitTrustPoint }) {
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

export function BrotzeitFaq({ faqs }: { faqs: BrotzeitPageContent["faqs"] }) {
  return (
    <SectionShell tone="black">
      <SectionHeading
        eyebrow="FAQ"
        title="Häufige Fragen zur Brotzeit"
        description="Antworten zur Auswahl, Kombination und einfachen Planung einer herzhaften Brotzeit."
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
