import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { collections } from "@/lib/catalog";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Jewellery Collections | Ansar Abhushan Kala Kendra" },
      {
        name: "description",
        content:
          "Browse gold, diamond, bridal, silver, daily wear, temple, kids, men's and gifting jewellery collections.",
      },
      { property: "og:title", content: "Jewellery Collections | Ansar Abhushan Kala Kendra" },
      { property: "og:description", content: "Explore gold, diamond and silver jewellery for every occasion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <SiteLayout>
      <section className="surface-beige py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="eyebrow">Our Collections</p>
          <h1 className="mt-4 text-4xl md:text-6xl">Nine ways to celebrate</h1>
          <p className="text-muted-foreground mx-auto mt-5 max-w-2xl">
            From a bride's full set to a first pair of studs — each collection is hallmarked,
            hand-finished and backed by lifetime exchange.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="card-lux group overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={900}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] group-hover:scale-108"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl">{c.name}</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
