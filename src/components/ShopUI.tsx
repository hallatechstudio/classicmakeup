import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="border-b border-border px-6 md:px-10 py-20 md:py-28 text-center">
      <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">{eyebrow}</span>
      <h1 className="font-display text-5xl md:text-7xl italic mb-6">{title}</h1>
      {subtitle && <p className="max-w-xl mx-auto text-foreground/70 leading-relaxed">{subtitle}</p>}
    </section>
  );
}

export function ProductGrid({ children }: { children: ReactNode }) {
  return (
    <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {children}
    </section>
  );
}

export function ProductCard({
  img,
  tag,
  name,
  price,
}: {
  img: string;
  tag: string;
  name: string;
  price: string;
}) {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[4/5] bg-card overflow-hidden mb-6">
        <img
          src={img}
          alt={name}
          loading="lazy"
          width={800}
          height={1000}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <p className="text-[10px] uppercase tracking-widest text-primary mb-2">{tag}</p>
      <h3 className="font-display text-xl italic mb-3">{name}</h3>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{price}</span>
        <button className="text-[10px] uppercase tracking-widest text-foreground/60 hover:text-primary transition-colors">
          Add to bag →
        </button>
      </div>
    </div>
  );
}
