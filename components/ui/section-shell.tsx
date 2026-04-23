import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

type SectionShellProps = {
  children: ReactNode;
  id?: string;
  tone?: "black" | "ink" | "charcoal";
  withLine?: boolean;
  bordered?: boolean;
  className?: string;
  containerClassName?: string;
};

export function SectionShell({
  children,
  id,
  tone = "black",
  withLine = false,
  bordered = false,
  className = "",
  containerClassName = ""
}: SectionShellProps) {
  const tones = {
    black: "bg-gourmet-black",
    ink: "bg-gourmet-ink",
    charcoal: "bg-gourmet-charcoal"
  };

  return (
    <section
      id={id}
      className={`${withLine ? "section-shell" : ""} ${
        bordered ? "border-y border-[#8ba631]/70" : ""
      } ${tones[tone]} py-24 sm:py-28 lg:py-36 ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
