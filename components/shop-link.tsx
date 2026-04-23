type ShopLinkProps = {
  className?: string;
  showLabel?: boolean;
};

export function ShopLink({ className = "", showLabel = false }: ShopLinkProps) {
  return (
    <a
      href="https://worldofgourmet.de"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="World of Gourmet Onlineshop oeffnen"
      className={`wog-btn wog-btn-secondary ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0"
        fill="none"
      >
        <path
          d="M5 7.5h14l-1.2 9.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 7.5a3.5 3.5 0 0 1 7 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M9 12h6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      {showLabel ? <span>Zum Onlineshop</span> : null}
    </a>
  );
}
