import type { CSSProperties } from "react";

type PlaceholderMediaProps = {
  label: string;
  className?: string;
  tone?: "warm" | "cool" | "deep";
};

export function PlaceholderMedia({
  label,
  className = "",
  tone = "warm"
}: PlaceholderMediaProps) {
  const tones = {
    warm: "0.4",
    cool: "0.25",
    deep: "0.2"
  };

  return (
    <div
      className={`media-placeholder relative overflow-hidden rounded-[8px] border border-gourmet-line/70 ${className}`}
      style={{ "--media-grid-opacity": tones[tone] } as CSSProperties}
      aria-label={`Bildplatzhalter: ${label}`}
    >
      <div className="absolute inset-x-6 top-6 z-10 h-px bg-gourmet-paper/[0.15]" />
      <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between gap-4">
        <span className="max-w-[12rem] text-xs uppercase text-gourmet-muted">Bildfläche</span>
        <span className="text-right font-serif text-lg text-gourmet-paper/80">
          {label}
        </span>
      </div>
    </div>
  );
}
