import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ProductGrid, ProductCard } from "@/components/ShopUI";
import foundationImg from "@/assets/product-foundation.jpg";

export const Route = createFileRoute("/face")({
  head: () => ({
    meta: [
      { title: "Face — Foundations & Concealers | Classic Makeup USA" },
      { name: "description", content: "High-coverage foundations, concealers and pressed powders for melanin-rich skin." },
    ],
  }),
  component: Page,
});

const ITEMS = [
  { tag: "Pro Ultra-Wear", name: "Just Like Skin Foundation", price: "₦12,500" },
  { tag: "HD Studio", name: "Studio Fix Liquid Foundation", price: "₦11,000" },
  { tag: "True Colour", name: "Matifying Liquid Foundation", price: "₦9,500" },
  { tag: "Total Coverage", name: "Concealing Matte Foundation", price: "₦10,800" },
  { tag: "Ultra Wear", name: "Concealer Stick", price: "₦5,200" },
  { tag: "12-in-1", name: "Sculpt & Set Pro Palette", price: "₦18,000" },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Face"
        title="Flawless, Long-Wear Coverage"
        subtitle="From buildable everyday glow to full-coverage matte mastery — formulated for the depth and warmth of African skin."
      />
      <ProductGrid>
        {ITEMS.map((p) => (
          <ProductCard key={p.name} img={foundationImg} {...p} />
        ))}
      </ProductGrid>
    </>
  );
}
