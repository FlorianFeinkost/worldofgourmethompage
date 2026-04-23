import Link from "next/link";
import type { ReactNode } from "react";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  className = ""
}: CtaLinkProps) {
  const variants = {
    primary: "wog-btn-primary",
    secondary: "wog-btn-secondary"
  };

  return (
    <Link href={href} className={`wog-btn ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
