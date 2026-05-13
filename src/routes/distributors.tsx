import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/distributors")({
  head: () => ({
    meta: [
      { title: "Become a Distributor | Classic Makeup USA" },
      { name: "description", content: "Join our worldwide distribution network and bring Classic Makeup to your market." },
    ],
  }),
  component: Page,
});

function Page() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      <section className="border-b border-border px-6 md:px-10 py-20 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Partnerships</span>
        <h1 className="font-display text-5xl md:text-7xl italic mb-6">Become a Distributor</h1>
        <p className="max-w-xl mx-auto text-foreground/70">From Lagos to the world — partner with Africa's #1 cosmetic brand.</p>
      </section>
      <section className="max-w-2xl mx-auto px-6 md:px-10 py-20">
        {submitted ? (
          <div className="text-center border border-primary/30 p-12">
            <h2 className="font-display text-3xl italic mb-4 text-primary">Thank You</h2>
            <p className="text-foreground/70">We'll review your application and reach out within 5 business days.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {[
              { label: "Full Name", type: "text", name: "name" },
              { label: "Business Name", type: "text", name: "business" },
              { label: "Email", type: "email", name: "email" },
              { label: "Country / Region", type: "text", name: "region" },
            ].map((f) => (
              <div key={f.name}>
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold block mb-2">{f.label}</label>
                <input required type={f.type} name={f.name} className="w-full bg-card border border-border px-4 py-3 text-sm focus:border-primary outline-none" />
              </div>
            ))}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-primary font-bold block mb-2">Tell us about your market</label>
              <textarea rows={4} className="w-full bg-card border border-border px-4 py-3 text-sm focus:border-primary outline-none" />
            </div>
            <button className="w-full px-8 py-4 bg-primary text-primary-foreground font-bold uppercase text-xs tracking-widest hover:bg-primary-light transition-all">
              Submit Application
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
