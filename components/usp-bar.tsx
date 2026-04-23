type UspBarProps = {
  items: {
    title: string;
    description: string;
  }[];
};

export function UspBar({ items }: UspBarProps) {
  return (
    <section className="border-b border-[#8ba631]/70 bg-gourmet-ink">
      <h2 className="sr-only">Vorteile beim Feinkost-Einkauf</h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-10">
        {items.map((item, index) => (
          <div key={item.title} className="py-8 lg:px-7">
            <p className="text-xs font-semibold uppercase text-gourmet-copper">
              0{index + 1}
            </p>
            <h3 className="mt-3 font-serif text-xl text-gourmet-paper">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-gourmet-muted">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
