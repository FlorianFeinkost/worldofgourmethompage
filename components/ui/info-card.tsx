import type { ReactNode } from "react";

type InfoCardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

export function InfoCard({
  children,
  className = "",
  interactive = false
}: InfoCardProps) {
  return (
    <article
      className={`wog-surface p-7 ${
        interactive ? "wog-surface-interactive" : ""
      } ${className}`}
    >
      {children}
    </article>
  );
}
