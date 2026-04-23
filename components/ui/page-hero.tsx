import type { ReactNode } from "react";
import { CtaLink } from "@/components/cta-link";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { ResponsiveImage } from "@/components/responsive-image";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  mediaLabel: string;
  imageSrc?: string;
  minHeight?: "home" | "page" | "compact";
  primaryCta?: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
  topContent?: ReactNode;
  footer?: ReactNode;
  frameColor?: "green";
};

export function PageHero({
  eyebrow,
  title,
  description,
  mediaLabel,
  imageSrc,
  minHeight = "page",
  primaryCta,
  secondaryCta,
  topContent,
  footer
}: PageHeroProps) {
  const height =
    minHeight === "home"
      ? "min-h-screen"
      : minHeight === "compact"
        ? "min-h-[29rem] lg:min-h-[32rem]"
        : "min-h-[36rem]";
  const innerHeight =
    minHeight === "home"
      ? "min-h-[calc(100svh-5rem)]"
      : minHeight === "compact"
        ? "min-h-[25rem] lg:min-h-[28rem]"
        : "min-h-[32rem]";
  const contentPadding =
    minHeight === "home"
      ? "py-12 sm:py-16 lg:py-20"
      : minHeight === "compact"
        ? "py-12 lg:py-14"
        : "py-20 lg:py-24";
  const hasBackgroundImage = Boolean(imageSrc);
  const sectionBorderClass = "border-[#8ba631]/70";
  const eyebrowBorderClass = "border-[#8ba631]/80";

  return (
    <section
      className={`relative isolate overflow-hidden border-b ${sectionBorderClass} bg-gourmet-black pt-28 sm:pt-20 ${height}`}
    >
      {hasBackgroundImage && imageSrc ? (
        <div className="absolute inset-y-0 right-0 z-0 w-full lg:w-[76%]">
          <ResponsiveImage
            src={imageSrc}
            alt={mediaLabel}
            priority={minHeight === "home"}
            sizes="(min-width: 1024px) 76vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : null}
      {!hasBackgroundImage ? (
        <PlaceholderMedia
          label={mediaLabel}
          tone="deep"
          className="absolute inset-0 z-0 h-full rounded-none border-0 opacity-[0.78]"
        />
      ) : null}
      {hasBackgroundImage ? (
        <>
          <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(36,36,36,0.86)_0%,rgba(36,36,36,0.62)_24%,rgba(36,36,36,0.26)_58%,rgba(36,36,36,0.04)_100%)]" />
          <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(36,36,36,0.34)_0%,rgba(36,36,36,0.04)_42%,rgba(36,36,36,0.48)_100%)]" />
          <div className="absolute inset-y-0 left-0 z-10 hidden w-[24%] bg-gourmet-black lg:block" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-44 bg-[linear-gradient(0deg,rgba(36,36,36,0.86),rgba(36,36,36,0))]" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_78%_18%,rgba(139,166,49,0.12),transparent_30%),linear-gradient(180deg,rgba(36,36,36,0.9),rgba(36,36,36,0.94))]" />
          <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(36,36,36,0.86)_0%,rgba(36,36,36,0.66)_50%,rgba(36,36,36,0.28)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-[linear-gradient(0deg,#242424,rgba(36,36,36,0))]" />
        </>
      )}

      {topContent ? (
        <Container className="relative z-30 pt-3 sm:pt-4">{topContent}</Container>
      ) : null}

      <Container
        className={`relative z-20 grid ${innerHeight} items-center ${contentPadding}`}
      >
        <div className={hasBackgroundImage ? "max-w-4xl lg:max-w-[58rem]" : "max-w-5xl"}>
          <p className={`mb-7 inline-flex rounded-[10px] border ${eyebrowBorderClass} bg-gourmet-copper/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gourmet-copper`}>
            {eyebrow}
          </p>
          <h1
            className={`text-balance max-w-5xl font-serif leading-[1.02] text-gourmet-paper ${
              hasBackgroundImage ? "text-4xl sm:text-5xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-7xl"
            }`}
          >
            {title}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-gourmet-bone/95 sm:text-xl">
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-11 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <CtaLink
                  href={primaryCta.href}
                  className="sm:min-w-52"
                >
                  {primaryCta.label}
                </CtaLink>
              ) : null}
              {secondaryCta ? (
                <CtaLink
                  href={secondaryCta.href}
                  variant="secondary"
                  className="sm:min-w-56"
                >
                  {secondaryCta.label}
                </CtaLink>
              ) : null}
            </div>
          )}
          {footer ? <div className="mt-10">{footer}</div> : null}
        </div>
      </Container>
    </section>
  );
}
