type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

const wideImages = new Set([
  "/images/categories/3-gruende.jpeg",
  "/images/categories/Fertiggerichte.jpeg",
  "/images/hero/hero-bild-2.jpeg"
]);

const extraWideImages = new Set(["/images/hero/hero-bild-1.jpeg"]);

function optimizedSrc(src: string, width: number) {
  const extensionIndex = src.lastIndexOf(".");
  const basePath = src.slice(0, extensionIndex).replace("/images/", "/images/optimized/");
  const extension = src.slice(extensionIndex);

  return `${basePath}-${width}${extension}`;
}

function responsiveWidths(src: string) {
  if (extraWideImages.has(src)) {
    return [640, 1024, 1536, 1920, 2400];
  }

  return wideImages.has(src) ? [640, 1024, 1536] : [640, 1024];
}

export function ResponsiveImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false
}: ResponsiveImageProps) {
  const widths = responsiveWidths(src);
  const fallbackWidth = widths[widths.length - 1];

  return (
    <img
      src={optimizedSrc(src, fallbackWidth)}
      srcSet={widths.map((width) => `${optimizedSrc(src, width)} ${width}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
