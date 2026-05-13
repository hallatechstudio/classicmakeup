import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ProductGrid, ProductCard } from "@/components/ShopUI";
import lipoilImg from "@/assets/product-lipoil.jpg";

export const Route = createFileRoute("/lips")({
  head: () => ({
    meta: [
      { title: "Lips — Oils & Mattes | Classic Makeup USA" },
      { name: "description", content: "Lip glow oils, matte lipsticks and stains in vibrant skin-flattering shades." },
    ],
  }),
  component: Page,
});

const ITEMS = [
  { tag: "Lip Glow Oil", name: "Radiance Lip Infusion", price: "₦6,500" },
  { tag: "Matte Mousse", name: "Velvet Matte Liquid Lip", price: "₦5,800" },
  { tag: "Long-Stay", name: "Bullet Lipstick — Mahogany", price: "₦4,200" },
  { tag: "Long-Stay", name: "Bullet Lipstick — Rosewood", price: "₦4,200" },
  { tag: "Lip Stain", name: "24hr Tint — Burgundy", price: "₦5,000" },
  { tag: "Lip Liner", name: "Precision Define Liner", price: "₦3,200" },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Lips"
        title="A Statement in Every Shade"
        subtitle="From glossy lip oils to plush matte mousses — vivid, kiss-proof colour for melanin lips."
      />
      <ProductGrid>
        {ITEMS.map((p) => (
          <ProductCard key={p.name} img={lipoilImg} {...p} />
        ))}
      </ProductGrid>
    </>
  );
}
