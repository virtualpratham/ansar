import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { site, whatsappLink } from "@/lib/site";
import craft from "@/assets/craft.jpg";
import showroom from "@/assets/showroom.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ansar Abhushan Kala Kendra" },
      {
        name: "description",
        content:
          "Discover Ansar Abhushan Kala Kendra, offering gold, diamond, silver and bridal jewellery in Chakia, Chandauli.",
      },
      { property: "og:title", content: "About Ansar Abhushan Kala Kendra" },
      { property: "og:description", content: "A trusted destination for gold, diamond and silver jewellery in Chakia, Chandauli." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const trustPoints = [
  "Weight and purity shown on a certified scale, in front of you",
  "Itemised making charges — never a bundled 'final price'",
  "Buyback at prevailing rate with no deduction on hallmarked gold",
  "Free lifetime cleaning, polishing and re-plating",
  "Bridal orders tracked with photos at every stage of making",
];

function About() {
  return (
    <SiteLayout>
      <section className="surface-beige py-24">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="eyebrow">About Us</p>
          <h1 className="mt-4 text-4xl md:text-6xl">Jewellery for every celebration</h1>
          <p className="text-muted-foreground mt-6 leading-relaxed">
            Ansar Abhushan Kala Kendra brings together gold, diamond, silver and bridal jewellery with
            a personal, attentive experience for families in Chakia and beyond.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our Collection</p>
          <h2 className="mt-3 text-4xl">Gold, diamond and silver</h2>
          <p className="text-muted-foreground mt-5 leading-relaxed">
            From everyday elegance to statement bridal pieces, our collection is chosen to help you
            mark life’s meaningful moments with confidence and style.
          </p>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Visit our showroom near Imam Chowk in Chakia for a closer look and thoughtful guidance
            from our team.
          </p>
        </div>
        <img src={craft} alt="Artisan crafting a gold pendant" loading="lazy" width={1200} height={900} className="rounded-3xl object-cover shadow-[var(--shadow-soft)]" />
      </section>

      <section className="bg-ink text-primary-foreground py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-3">
          {[
            { h: "Our Craftsmanship", p: "Hand-drawn designs, wax carving, casting, stone setting and hand-finishing — all under one roof, so quality is never outsourced." },
            { h: "Our Vision", p: "To be the most trusted jewellery house for Indian families at home and abroad, where price, purity and provenance are never in question." },
            { h: "Our Mission", p: "To make heirloom-grade jewellery accessible through honest pricing, flexible savings schemes and patient, unhurried guidance." },
          ].map((b) => (
            <div key={b.h} className="border-primary/25 rounded-3xl border p-8">
              <h2 className="text-primary-foreground text-2xl">{b.h}</h2>
              <p className="mt-4 text-sm leading-relaxed opacity-80">{b.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 lg:grid-cols-2">
        <img src={showroom} alt="Ansar Abhushan Kala Kendra showroom" loading="lazy" width={1400} height={900} className="rounded-3xl object-cover shadow-[var(--shadow-soft)]" />
        <div>
          <p className="eyebrow">Why Customers Trust Us</p>
          <h2 className="mt-3 text-4xl">A personal experience, every time</h2>
          <ul className="mt-8 space-y-4">
            {trustPoints.map((t) => (
              <li key={t} className="flex gap-4 text-sm leading-relaxed">
                <span className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappLink("Hi! I'd like to know more about Ansar Abhushan Kala Kendra.")} target="_blank" rel="noreferrer" className="btn-lux">
              <MessageCircle className="size-4" /> WhatsApp Us
            </a>
            <a href={site.phoneHref} className="btn-outline-lux">Call {site.phone}</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
