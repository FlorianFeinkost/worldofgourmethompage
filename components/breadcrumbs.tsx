import Link from "next/link";

type BreadcrumbItem = {
  name: string;
  href: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[#8ba631]/70 bg-gourmet-black px-5 py-3 text-sm text-gourmet-muted sm:px-8 lg:px-10"
    >
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span aria-current="page" className="text-gourmet-paper">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition duration-300 hover:text-gourmet-paper"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
