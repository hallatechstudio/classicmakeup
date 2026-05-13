import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Instagram } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Classic Makeup USA" },
      { name: "description", content: "Reach our Lagos showrooms and customer care team." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <section className="border-b border-border px-6 md:px-10 py-20 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">Contact</span>
        <h1 className="font-display text-5xl md:text-7xl italic">Get In Touch</h1>
      </section>
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <MapPin className="mx-auto text-primary mb-4" />
          <h3 className="font-display text-xl italic mb-3">Visit</h3>
          <p className="text-sm text-foreground/70 leading-relaxed">71 Bode Thomas Street<br />Surulere, Lagos<br /><br />Classic Makeup Plaza, BBA Trade-Fair</p>
        </div>
        <div className="text-center">
          <Mail className="mx-auto text-primary mb-4" />
          <h3 className="font-display text-xl italic mb-3">Email</h3>
          <p className="text-sm text-foreground/70">care@classicmakeupusa.com</p>
        </div>
        <div className="text-center">
          <Instagram className="mx-auto text-primary mb-4" />
          <h3 className="font-display text-xl italic mb-3">Follow</h3>
          <a href="https://instagram.com/classicmakeupusa" target="_blank" rel="noreferrer" className="text-sm text-foreground/70 hover:text-primary">@classicmakeupusa</a>
        </div>
      </section>
    </div>
  );
}
