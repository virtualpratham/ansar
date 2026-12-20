import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { collections } from "@/lib/catalog";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-primary-foreground/90 text-[0.68rem] tracking-[0.28em] uppercase">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 text-center">
          <span>BIS Hallmarked · Lifetime Exchange · Free Cleaning</span>
        </div>
      </div>
      <div
        className={`transition-all duration-500 ${
          scrolled ? "glass-panel" : "bg-background"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 lg:flex lg:justify-between">
          <Link to="/" className="min-w-0">
            <span className="font-display block text-2xl leading-none tracking-[0.18em] uppercase">
              {site.name}
            </span>
            <span className="eyebrow mt-1 block text-[0.6rem]">{site.tagline}</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm lg:flex">
            <Link to="/" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/collections" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
              Collections
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
              About
            </Link>
            <a href={site.phoneHref} className="hover:text-primary inline-flex items-center gap-2 transition-colors">
              <Phone className="size-4" /> {site.phone}
            </a>
            <a href={whatsappLink("Hello! I would like to book a showroom visit.")} target="_blank" rel="noreferrer" className="btn-lux">
              Book Appointment
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="border-primary/40 shrink-0 rounded-full border p-2 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="border-border animate-fade-in border-t px-4 pb-6 lg:hidden">
            <div className="grid gap-1 py-3 text-sm">
              <Link to="/" onClick={() => setOpen(false)} className="py-2">Home</Link>
              <Link to="/collections" onClick={() => setOpen(false)} className="py-2">All Collections</Link>
              {collections.slice(0, 4).map((c) => (
                <Link
                  key={c.slug}
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground py-2 pl-4"
                >
                  {c.name}
                </Link>
              ))}
              <Link to="/about" onClick={() => setOpen(false)} className="py-2">About Us</Link>
            </div>
            <a href={whatsappLink("Hello! I would like to book a showroom visit.")} target="_blank" rel="noreferrer" className="btn-lux w-full">
              Book Appointment
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
