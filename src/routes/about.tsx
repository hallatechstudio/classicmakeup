import { createFileRoute } from "@tanstack/react-router";
import storyImg from "@/assets/story.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Classic Makeup USA" },
      { name: "description", content: "Born in Lagos. Built for melanin. The story behind Africa's #1 cosmetics brand." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <section className="border-b border-border px-6 md:px-10 py-20 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Our Story</span>
        <h1 className="font-display text-5xl md:text-7xl italic">Born in Lagos. Built for Melanin.</h1>
      </section>
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-16 items-center">
        <img src={storyImg} alt="Brand portrait" loading="lazy" width={1000} height={1200} className="w-full aspect-[4/5] object-cover" />
        <div className="space-y-6 text-foreground/75 leading-relaxed">
          <p>Classic Makeup USA was founded with a singular obsession: master the art of full-coverage cosmetics for deeper skin tones.</p>
          <p>For over fifteen years, we've engineered formulas in the heart of Lagos that withstand the West African sun — humidity-resistant, oil-controlling, and unapologetically pigmented.</p>
          <p>Every shade is developed alongside the women who wear them. From Amber to Midnight, our 45-shade range is a love letter to the spectrum of melanin.</p>
          <p className="font-display text-2xl italic text-primary pt-4 border-t border-border">"Quality, affordable, inclusive — for every skin tone."</p>
        </div>
      </section>
    </div>
  );
}
