import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/face", label: "Face" },
  { to: "/eyes", label: "Eyes" },
  { to: "/lips", label: "Lips" },
  { to: "/shade-finder", label: "Shade Finder" },
  { to: "/about", label: "About" },
  { to: "/distributors", label: "Distributors" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <nav className="flex items-center justify-between px-6 md:px-10 py-5">
        <Link to="/" className="font-display italic text-2xl tracking-widest text-primary font-bold">
          CLASSIC
        </Link>
        <div className="hidden lg:flex space-x-8 text-[11px] font-semibold uppercase tracking-[0.2em]">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-primary transition-colors"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden md:inline-block text-[11px] font-bold uppercase tracking-widest border border-primary/40 text-primary px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Contact
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-border px-6 py-6 flex flex-col gap-5 bg-background">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-widest font-semibold hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
