type InstagramLinkProps = {
  className?: string;
};

export function InstagramLink({ className = "" }: InstagramLinkProps) {
  return (
    <a
      href="https://www.instagram.com/worldofgourmet.de"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="World of Gourmet auf Instagram öffnen"
      className={`inline-grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.02] text-gourmet-copper transition-[border-color,color,background-color,transform] duration-200 ease-out hover:border-[#8ba631]/28 hover:bg-white/[0.045] hover:text-gourmet-paper ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
      >
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="4.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="3.6"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" />
      </svg>
    </a>
  );
}
