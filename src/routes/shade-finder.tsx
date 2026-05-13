import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/shade-finder")({
  head: () => ({
    meta: [
      { title: "Shade Finder | Classic Makeup USA" },
      { name: "description", content: "Discover your perfect foundation match across our 45-shade inclusive range." },
    ],
  }),
  component: Page,
});

const DEPTHS = ["Light", "Medium", "Tan", "Deep", "Rich Deep"] as const;
const UNDERTONES = ["Cool", "Neutral", "Warm", "Olive"] as const;

const MATCHES: Record<string, { name: string; hex: string }[]> = {
  "Light-Warm": [{ name: "Amber", hex: "#E8C39E" }, { name: "Beige", hex: "#DDB48A" }],
  "Medium-Warm": [{ name: "Caramel", hex: "#C68E62" }, { name: "Honey", hex: "#B07A4F" }],
  "Tan-Warm": [{ name: "Bronze", hex: "#A56B46" }, { name: "Beautiful Bronze", hex: "#9C6440" }],
  "Deep-Warm": [{ name: "Chocolate", hex: "#7B4B2A" }, { name: "Cocoa", hex: "#5C341A" }],
  "Rich Deep-Warm": [{ name: "Ebony", hex: "#3B2212" }, { name: "Midnight", hex: "#26160C" }],
};

function Page() {
  const [depth, setDepth] = useState<typeof DEPTHS[number]>("Medium");
  const [tone, setTone] = useState<typeof UNDERTONES[number]>("Warm");

  const matches = useMemo(() => {
    return MATCHES[`${depth}-${tone}`] ?? MATCHES[`${depth}-Warm`] ?? MATCHES["Medium-Warm"];
  }, [depth, tone]);

  return (
    <div>
      <section className="border-b border-border px-6 md:px-10 py-20 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Shade Finder</span>
        <h1 className="font-display text-5xl md:text-7xl italic mb-4">Find Your Match</h1>
        <p className="max-w-xl mx-auto text-foreground/70">Tell us about your skin and we'll point you to your perfect foundation.</p>
      </section>

      <section className="max-w-4xl mx-auto px-6 md:px-10 py-16">
        <div className="mb-12">
          <h3 className="text-[11px] uppercase tracking-widest font-bold text-primary mb-4">1 — Depth</h3>
          <div className="flex flex-wrap gap-3">
            {DEPTHS.map((d) => (
              <button
                key={d}
                onClick={() => setDepth(d)}
                className={`px-5 py-3 text-xs uppercase tracking-widest border transition-all ${
                  depth === d
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/20 hover:border-primary"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-[11px] uppercase tracking-widest font-bold text-primary mb-4">2 — Undertone</h3>
          <div className="flex flex-wrap gap-3">
            {UNDERTONES.map((u) => (
              <button
                key={u}
                onClick={() => setTone(u)}
                className={`px-5 py-3 text-xs uppercase tracking-widest border transition-all ${
                  tone === u
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/20 hover:border-primary"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-12">
          <h3 className="text-[11px] uppercase tracking-widest font-bold text-primary mb-6">Your Matches</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {matches.map((m) => (
              <div key={m.name} className="text-center">
                <div
                  className="size-32 mx-auto rounded-full ring-2 ring-primary/30 mb-4"
                  style={{ backgroundColor: m.hex }}
                />
                <p className="font-display text-xl italic">{m.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
