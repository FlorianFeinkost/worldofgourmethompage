type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = ""
}: SectionHeadingProps) {
  const alignment = align === "left" ? "text-left" : "mx-auto text-center";
  const descriptionAlignment = align === "left" ? "" : "mx-auto";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gourmet-copper">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance font-serif text-3xl leading-[1.05] text-gourmet-paper sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 max-w-2xl text-base leading-8 text-gourmet-muted sm:text-lg ${descriptionAlignment}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
