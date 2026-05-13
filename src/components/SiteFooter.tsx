import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="px-6 md:px-10 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display italic text-3xl tracking-widest text-primary font-bold mb-4">
            CLASSIC
          </div>
          <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
            Africa's number one cosmetics brand. Engineered in Lagos for the depth, warmth and brilliance of melanin-rich skin.
          </p>
        </div>
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest mb-4 text-primary">Showrooms</h4>
          <p className="text-sm text-muted-foreground mb-2">71 Bode Thomas Street, Surulere, Lagos</p>
          <p className="text-sm text-muted-foreground">Classic Makeup Plaza, BBA Trade-Fair, Lagos</p>
        </div>
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest mb-4 text-primary">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">Our Story</Link></li>
            <li><Link to="/distributors" className="hover:text-primary">Distributors</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li>
              <a href="https://instagram.com/classicmakeupusa" target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2">
                <Instagram size={14} /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
        <span>© {new Date().getFullYear()} Emmy Classic Cosmetics Ltd.</span>
        <span>Crafted in Lagos. Loved Worldwide.</span>
      </div>
    </footer>
  );
}
