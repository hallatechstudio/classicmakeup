import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ProductGrid, ProductCard } from "@/components/ShopUI";
import paletteImg from "@/assets/product-palette.jpg";

export const Route = createFileRoute("/eyes")({
  head: () => ({
    meta: [
      { title: "Eyes — Palettes & Liners | Classic Makeup USA" },
      { name: "description", content: "High-pigment eyeshadow palettes and bold liners crafted for African beauty." },
    ],
  }),
  component: Page,
});

const ITEMS = [
  { tag: "Olympic", name: "Glory 18-Pan Palette", price: "₦18,200" },
  { tag: "Rainbow", name: "Vibrance 18-Pan Palette", price: "₦17,500" },
  { tag: "Pro Artistry", name: "45-Color Master Palette", price: "₦26,000" },
  { tag: "Liquid Liner", name: "Onyx Precision Liner", price: "₦4,500" },
  { tag: "Brow Pro", name: "Sculpt Brow Pomade", price: "₦5,000" },
  { tag: "Lash Effect", name: "Volume Mascara", price: "₦4,800" },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Eyes"
        title="Pigment, Power, Precision"
        subtitle="Highly pigmented shades with a buttery payoff — engineered to pop on every undertone."
      />
      <ProductGrid>
        {ITEMS.map((p) => (
          <ProductCard key={p.name} img={paletteImg} {...p} />
        ))}
      </ProductGrid>
    </>
  );
}
