import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { collections } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-ink text-primary-foreground/80 mt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display block text-3xl tracking-[0.18em] uppercase text-primary-foreground">
            {site.name}
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Three generations of hallmarked craftsmanship — bridal, gold, diamond and silver
            jewellery made for Indian celebrations.
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="border-primary/40 mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-primary/15"
          >
            <Instagram className="size-4" /> Follow
          </a>
        </div>

        <div>
          <h4 className="text-primary-foreground text-lg">Collections</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link to="/collections/$slug" params={{ slug: c.slug }} className="hover:text-primary transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary-foreground text-lg">Visit Us</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0" />{site.address}</li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0" />{site.hours}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0" /><span className="flex flex-col gap-1">{site.phoneNumbers.map((phone) => <a key={phone.href} href={phone.href} className="hover:text-primary transition-colors">{phone.label}</a>)}</span></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0" /><a href={`mailto:${site.email}`} className="break-all">{site.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary-foreground text-lg">Our Collections</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Gold jewellery</li>
            <li>Diamond jewellery</li>
            <li>Silver jewellery</li>
            <li>Bridal and occasion pieces</li>
            <li>Personalised guidance in-store</li>
          </ul>
        </div>
      </div>

      <div className="border-primary/15 border-t">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-6 text-xs">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Gold · Diamond · Silver</span>
        </div>
      </div>
    </footer>
  );
}
