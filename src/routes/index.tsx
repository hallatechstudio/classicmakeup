import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import foundationImg from "@/assets/product-foundation.jpg";
import paletteImg from "@/assets/product-palette.jpg";
import lipoilImg from "@/assets/product-lipoil.jpg";
import storyImg from "@/assets/story.jpg";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Classic Makeup USA — Melanin Perfected" },
      { name: "description", content: "Africa's #1 cosmetics brand. High-coverage foundations, palettes and lip oils designed for women of color." },
    ],
  }),
  component: Index,
});

const SHADES = [
  { name: "Amber", hex: "#E8C39E" },
  { name: "Caramel", hex: "#C68E62" },
  { name: "Bronze", hex: "#A56B46" },
  { name: "Honey", hex: "#B07A4F" },
  { name: "Chocolate", hex: "#7B4B2A" },
  { name: "Cocoa", hex: "#5C341A" },
  { name: "Ebony", hex: "#3B2212" },
  { name: "Midnight", hex: "#26160C" },
];

const PRODUCTS = [
  {
    img: foundationImg,
    tag: "HD Matte Foundation",
    name: "Just Like Skin Pro-Wear",
    price: "₦12,500",
    to: "/face",
  },
  {
    img: paletteImg,
    tag: "Olympic 18-Pan Palette",
    name: "Glory Eyeshadow Collection",
    price: "₦18,200",
    to: "/eyes",
  },
  {
    img: lipoilImg,
    tag: "Lip Glow Oil",
    name: "Radiance Lip Infusion",
    price: "₦6,500",
    to: "/lips",
  },
] as const;

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex flex-col md:flex-row items-stretch border-b border-border">
        <div className="w-full md:w-1/2 px-8 md:px-16 lg:px-24 py-16 md:py-24 lg:py-32 flex flex-col justify-center z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-6">Africa's #1 Cosmetics Brand</span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] mb-8 italic">
            Melanin <br />
            <span className="not-italic font-bold text-primary">Perfected.</span>
          </h1>
          <p className="max-w-md text-foreground/70 leading-relaxed mb-10 text-base">
            Africa's premier high-coverage formula. Engineered for tropical heat, designed for every depth of melanin-rich skin. Long-wear, matte and absolutely flawless.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/face" className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase text-[10px] tracking-widest hover:bg-primary-light transition-all inline-flex items-center gap-2">
              Shop the Collection <ArrowRight size={14} />
            </Link>
            <Link to="/shade-finder" className="px-8 py-4 border border-foreground/20 font-bold uppercase text-[10px] tracking-widest hover:bg-foreground hover:text-background transition-all">
              Find Your Shade
            </Link>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-[500px] md:h-auto relative">
          <img
            src={heroImg}
            alt="Editorial portrait of a Black woman with golden eyeshadow makeup"
            className="w-full h-full object-cover"
            width={1080}
            height={1920}
          />
          <div className="absolute bottom-12 -left-6 md:-left-12 hidden lg:block p-6 bg-background border border-primary/30 shadow-2xl max-w-xs">
            <p className="text-[10px] uppercase tracking-widest text-primary mb-1">New Arrival</p>
            <p className="font-display text-xl">Pro-Matte HD Foundation</p>
          </div>
        </div>
      </section>

      {/* Shade Spectrum */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-16 text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4">The Spectrum</span>
            <h2 className="font-display text-4xl md:text-5xl mb-4">Inclusive by Design</h2>
            <div className="h-px w-24 bg-primary mb-6" />
            <p className="text-foreground/60 max-w-xl text-sm leading-relaxed">
              From the lightest honey to the deepest ebony — our 45-shade spectrum ensures no woman is ever left behind.
            </p>
          </div>

          <div className="flex justify-center flex-wrap gap-6">
            {SHADES.map((s) => (
              <div key={s.name} className="group cursor-pointer flex flex-col items-center">
                <div
                  className="size-20 rounded-full border-2 border-transparent group-hover:border-primary group-hover:scale-110 transition-all duration-300"
                  style={{ backgroundColor: s.hex }}
                />
                <p className="text-[10px] uppercase tracking-widest text-center mt-3 text-foreground/70 group-hover:text-primary transition-colors">
                  {s.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-10 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-3 block">Best Sellers</span>
              <h2 className="font-display text-4xl md:text-5xl italic">Signature Edits</h2>
            </div>
            <Link to="/face" className="text-[11px] font-bold uppercase tracking-widest text-primary hover:text-primary-light inline-flex items-center gap-2">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {PRODUCTS.map((p, i) => (
              <Link to={p.to} key={p.name} className={`group ${i === 1 ? "md:mt-12" : ""}`}>
                <div className="relative aspect-[4/5] bg-background overflow-hidden mb-6">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-primary mb-2">{p.tag}</p>
                <h3 className="font-display text-xl md:text-2xl italic mb-3">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{p.price}</span>
                  <span className="text-[10px] uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors">
                    Shop →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16">
          <div className="relative order-2 md:order-1">
            <img
              src={storyImg}
              alt="Black woman laughing with radiant skin"
              loading="lazy"
              width={1000}
              height={1200}
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-8 -right-4 md:-right-12 hidden md:block w-72 bg-background border border-primary/30 p-8">
              <p className="font-display text-lg italic leading-snug">
                "Designed in Lagos for the woman who demands elegance without compromise."
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Our Heritage</span>
            <h2 className="font-display text-4xl md:text-5xl italic leading-tight mb-8">
              Africa's number one <br />cosmetic authority.
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-8">
              Born in the heart of Lagos, our products are stress-tested against the West African heat — humidity-resistant, long-wear mastery that stays as vibrant at midnight as it did at dawn. We don't just match shades; we celebrate the richness of melanin.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="font-display text-3xl text-primary italic">15+</div>
                <div className="text-[10px] uppercase tracking-widest text-foreground/60 mt-1">Years Expertise</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary italic">45</div>
                <div className="text-[10px] uppercase tracking-widest text-foreground/60 mt-1">Deep Shades</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary italic">36K</div>
                <div className="text-[10px] uppercase tracking-widest text-foreground/60 mt-1">Community</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distributor CTA */}
      <section className="py-32 px-6 md:px-10 relative overflow-hidden border-t border-border">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Partnerships</span>
          <h2 className="font-display text-4xl md:text-5xl mb-8">Empower Your Beauty Business</h2>
          <p className="text-foreground/60 mb-12 leading-loose max-w-xl mx-auto">
            Become a certified distributor of Africa's most trusted cosmetic brand. From Lagos to the world — let's redefine the standard of beauty together.
          </p>
          <Link to="/distributors" className="inline-block px-12 py-5 bg-primary text-primary-foreground font-bold uppercase text-xs tracking-widest hover:bg-primary-light transition-all">
            Join our Network
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-24 opacity-[0.04] pointer-events-none select-none">
          <p className="text-[200px] md:text-[280px] font-display font-bold leading-none italic">Lagos</p>
        </div>
      </section>
    </div>
  );
}
