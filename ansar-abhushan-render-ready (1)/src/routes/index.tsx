import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  MessageCircle,
  CalendarHeart,
  ShieldCheck,
  Gem,
  BadgeIndianRupee,
  Sparkles,
  Star,
  MapPin,
  Instagram,
  ArrowRight,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { QuickView } from "@/components/site/QuickView";
import { collections, products, type Product } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";
import hero from "@/assets/hero-bridal.jpg";
import craft from "@/assets/craft.jpg";
import showroom from "@/assets/showroom.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ansar Abhushan Kala Kendra | Gold, Diamond & Silver" },
      {
        name: "description",
        content:
          "Explore gold, diamond, silver and bridal jewellery at Ansar Abhushan Kala Kendra in Chakia, Chandauli. Visit us or enquire on WhatsApp.",
      },
      { property: "og:title", content: "Ansar Abhushan Kala Kendra — Gold, Diamond & Silver" },
      {
        property: "og:description",
        content:
          "Gold, diamond, silver and bridal jewellery in Chakia, Chandauli. Contact us for your next piece.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const reviews = [
  {
    name: "Ananya & Rohan",
    city: "Chakia",
    text: "They helped us choose the perfect bridal set. The guidance was warm, thoughtful and exactly what our family needed.",
  },
  {
    name: "Meera Iyer",
    city: "Chennai",
    text: "Transparent making charges, honest weight, and the diamond certificate explained patiently. Rare experience these days.",
  },
  {
    name: "Sanjay Menon",
    city: "Dubai (NRI)",
    text: "Ordered over WhatsApp, video-verified every piece, delivered to my family in India. Flawless service.",
  },
];

const trust = [
  {
    icon: ShieldCheck,
    title: "BIS 916 Hallmark",
    text: "Every gold piece independently assayed and hallmarked.",
  },
  {
    icon: Gem,
    title: "IGI / GIA Diamonds",
    text: "Certified for cut, colour, clarity and carat — no exceptions.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    text: "Daily rate card, itemised making charges, zero surprises.",
  },
  {
    icon: Sparkles,
    title: "Lifetime Care",
    text: "Free cleaning, polishing and lifetime exchange on all purchases.",
  },
];

function Home() {
  const [quick, setQuick] = useState<Product | null>(null);
  const latest = products.filter((_, i) => i % 7 === 0).slice(0, 4);

  return (
    <>
      <SiteLayout>
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <img
            src={hero}
            fetchPriority="high"
            alt="Indian bride wearing a handcrafted gold temple necklace and jhumkas"
            width={1920}
            height={1200}
            className="absolute inset-0 -z-10 size-full object-cover object-right"
          />
          <div className="from-beige via-beige/85 absolute inset-0 -z-10 bg-gradient-to-r to-transparent" />
          <div className="mx-auto max-w-7xl px-4 py-28 md:py-40">
            <div className="reveal-up max-w-2xl">
              <p className="eyebrow">Chakia · Chandauli · Uttar Pradesh</p>
              <h1 className="mt-5 text-4xl leading-[1.08] md:text-6xl lg:text-7xl">
                Timeless Jewellery <span className="text-gradient-gold">Crafted</span> for Every
                Celebration
              </h1>
              <p className="text-muted-foreground mt-6 max-w-lg text-base leading-relaxed md:text-lg">
                Discover handcrafted Gold, Diamond, Silver and Bridal Collections — hallmarked,
                honestly priced and finished by hand in our own atelier.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/collections" className="btn-lux">
                  Explore Collection
                </Link>
                <a
                  href={whatsappLink("Hi! I'd like to book a showroom appointment.")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-lux"
                >
                  <CalendarHeart className="size-4" /> Book Appointment
                </a>
                <a
                  href={whatsappLink("Hi! I have a jewellery enquiry.")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-lux text-whatsapp border-whatsapp/50"
                >
                  <MessageCircle className="size-4" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="bg-ink text-primary-foreground/85 overflow-hidden py-3">
          <div className="marquee-track flex w-max gap-12 text-[0.7rem] tracking-[0.32em] whitespace-nowrap uppercase">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex gap-12">
                <span>Bridal Consultations</span>
                <span>·</span>
                <span>Gold Savings Scheme</span>
                <span>·</span>
                <span>Old Gold Exchange</span>
                <span>·</span>
                <span>Custom Design Studio</span>
                <span>·</span>
                <span>NRI Video Shopping</span>
                <span>·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Featured categories */}
        <section className="mx-auto max-w-7xl px-4 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Featured Categories</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Find your occasion</h2>
            </div>
            <Link
              to="/collections"
              className="text-primary inline-flex items-center gap-2 text-sm tracking-[0.18em] uppercase"
            >
              All collections <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="card-lux group relative block overflow-hidden"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={900}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                />
                <div className="from-ink/80 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-primary-foreground">
                  <h3 className="text-2xl">{c.name}</h3>
                  <p className="mt-1 text-sm opacity-85">{c.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest collections */}
        <section className="surface-beige py-24">
          <div className="mx-auto max-w-7xl px-4">
            <p className="eyebrow">New Arrivals</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Latest from the atelier</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {latest.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuick} />
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 lg:grid-cols-2">
          <img
            src={craft}
            alt="Goldsmith hand-finishing an intricate gold pendant"
            loading="lazy"
            width={1200}
            height={900}
            className="rounded-3xl object-cover shadow-[var(--shadow-soft)]"
          />
          <div>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Fifty years of hands, not machines</h2>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              Three generations of karigars work in our in-house atelier. Every setting is checked
              under loupe, every clasp stress-tested, every gram weighed in front of you.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {trust.map((t) => (
                <div key={t.title} className="flex gap-4">
                  <span className="bg-accent text-primary grid size-11 shrink-0 place-items-center rounded-full">
                    <t.icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg">{t.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certification */}
        <section className="bg-ink text-primary-foreground py-20">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="eyebrow">Certified & Assured</p>
            <h2 className="text-primary-foreground mt-3 text-4xl md:text-5xl">
              Bought with proof, not promises
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {["BIS 916 Hallmark", "IGI Certified", "GIA Graded", "Hallmark Unique ID"].map(
                (c) => (
                  <div key={c} className="border-primary/25 rounded-2xl border px-6 py-10">
                    <p className="font-display text-2xl">{c}</p>
                  </div>
                ),
              )}
            </div>
            <p className="text-primary-foreground/70 mx-auto mt-8 max-w-2xl text-sm">
              Every invoice carries the hallmark unique ID, net weight, stone weight and making
              charge — so your family can verify value at any time, anywhere.
            </p>
          </div>
        </section>

        {/* Reviews */}
        <section className="mx-auto max-w-7xl px-4 py-24">
          <p className="eyebrow">Customer Reviews</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Families who trust us</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="card-lux p-8">
                <div className="text-primary flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="fill-primary size-4" />
                  ))}
                </div>
                <blockquote className="font-display mt-5 text-xl leading-relaxed">
                  “{r.text}”
                </blockquote>
                <figcaption className="text-muted-foreground mt-6 text-sm">
                  {r.name} · {r.city}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Instagram */}
        <section className="surface-beige py-24">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Gold · Diamond · Silver</p>
                <h2 className="mt-3 text-4xl md:text-5xl">Jewellery gallery</h2>
              </div>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="btn-outline-lux">
                <Instagram className="size-4" /> Follow
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {collections.slice(0, 6).map((c) => (
                <a
                  key={c.slug}
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative overflow-hidden rounded-2xl"
                >
                  <img
                    src={c.image}
                    alt={`${c.name} on Instagram`}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="bg-ink/40 absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
                    <Instagram className="text-primary-foreground size-6" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Visit / Map */}
        <section className="mx-auto max-w-7xl px-4 py-24">
          <div className="grid items-stretch gap-8 lg:grid-cols-2">
            <div className="card-lux overflow-hidden">
              <img
                src={showroom}
                alt="Ansar Abhushan Kala Kendra showroom interior"
                loading="lazy"
                width={1400}
                height={900}
                className="h-56 w-full object-cover"
              />
              <div className="p-8">
                <p className="eyebrow">Visit the Showroom</p>
                <h2 className="mt-3 text-3xl md:text-4xl">Come see it in person</h2>
                <p className="text-muted-foreground mt-4 flex gap-3 text-sm">
                  <MapPin className="mt-0.5 size-4 shrink-0" /> {site.address}
                </p>
                <p className="text-muted-foreground mt-2 text-sm">{site.hours}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={whatsappLink("Hi! I'd like to book a showroom visit.")}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-lux"
                  >
                    Book a Visit
                  </a>
                  <a href={site.phoneHref} className="btn-outline-lux">
                    Call {site.phone}
                  </a>
                </div>
              </div>
            </div>
            <iframe
              title="Ansar Abhushan Kala Kendra showroom location"
              src={site.mapEmbed}
              loading="lazy"
              className="min-h-[380px] w-full rounded-3xl border-0 shadow-[var(--shadow-soft)]"
            />
          </div>
        </section>
      </SiteLayout>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </>
  );
}
