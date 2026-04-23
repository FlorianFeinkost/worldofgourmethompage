import { AudienceSection } from "@/components/why/audience-section";
import { DifferenceSection } from "@/components/why/difference-section";
import { LimitationSection } from "@/components/why/limitation-section";
import { RoleSection } from "@/components/why/role-section";
import { TransparencySection } from "@/components/why/transparency-section";
import { TrustArgumentsSection } from "@/components/why/trust-arguments-section";
import { WhyFinalCta } from "@/components/why/why-final-cta";
import { WhyHero } from "@/components/why/why-hero";
import {
  audiences,
  differencePoints,
  limitationPoints,
  rolePoints,
  selectionSteps,
  serviceSignals,
  trustArguments
} from "@/lib/why-data";
import {
  createBreadcrumbSchema,
  createSeoMetadata,
  staticPageSeo
} from "@/lib/seo";

export const metadata = createSeoMetadata(staticPageSeo.why);

export default function WarumPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Startseite", href: "/" },
    { name: "Warum World of Gourmet", href: "/warum" }
  ]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WhyHero />
      <RoleSection points={rolePoints} />
      <TransparencySection
        selectionSteps={selectionSteps}
        serviceSignals={serviceSignals}
      />
      <LimitationSection points={limitationPoints} />
      <TrustArgumentsSection arguments={trustArguments} />
      <AudienceSection audiences={audiences} />
      <DifferenceSection points={differencePoints} />
      <WhyFinalCta />
    </main>
  );
}
