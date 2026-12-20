import { createFileRoute, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { DbProductCard } from "@/components/site/DbProductCard";
import { QuickView } from "@/components/site/QuickView";
import { useDbProducts, useSignedImages } from "@/lib/products";
import { getCollection, productsOf, type Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Collection unavailable | Ansar Abhushan Kala Kendra" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { collection } = loaderData;
    const title = `${collection.name} | Ansar Abhushan Kala Kendra`;
    return {
      meta: [
        { title },
        { name: "description", content: collection.description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: collection.description.slice(0, 155) },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CollectionPage,
});

const SORTS = ["Featured", "Name: A–Z", "Name: Z–A"] as const;

function CollectionPage() {
  const { collection } = Route.useLoaderData();
  const all = productsOf(collection.slug);
  const { data: dbProducts = [] } = useDbProducts(collection.slug);
  const { data: covers } = useSignedImages(dbProducts.flatMap((p) => p.images.slice(0, 1)));
  const [type, setType] = useState("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Featured");
  const [quick, setQuick] = useState<Product | null>(null);

  const types = ["All", ...Array.from(new Set(all.map((p) => p.type)))];

  const list = useMemo(() => {
    const filtered = type === "All" ? all : all.filter((p) => p.type === type);
    const sorted = [...filtered];
    if (sort === "Name: A–Z") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Name: Z–A") sorted.sort((a, b) => b.name.localeCompare(a.name));
    return sorted;
  }, [all, type, sort]);

  return (
    <>
      <SiteLayout>
        <section className="relative isolate overflow-hidden">
          <img
            src={collection.image}
            alt={collection.name}
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="from-ink/85 to-ink/35 absolute inset-0 -z-10 bg-gradient-to-r" />
          <div className="text-primary-foreground mx-auto max-w-7xl px-4 py-28">
            <p className="eyebrow">Collection</p>
            <h1 className="text-primary-foreground mt-4 max-w-2xl text-4xl md:text-6xl">
              {collection.name}
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed opacity-90">{collection.description}</p>
            <p className="mt-5 text-sm tracking-[0.18em] uppercase opacity-75">
              {collection.metal} · {collection.purity}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 ${
                    type === t
                      ? "bg-ink text-primary-foreground"
                      : "border-border hover:border-primary border"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as (typeof SORTS)[number])}
              aria-label="Sort products"
              className="border-border rounded-full border bg-transparent px-4 py-2 text-xs tracking-[0.16em] uppercase"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {dbProducts.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow">From our showroom photoshoot</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {dbProducts.map((p) => (
                  <DbProductCard key={p.id} product={p} cover={covers?.[p.images[0] ?? ""]} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuick} />
            ))}
          </div>
        </section>

        <section className="surface-beige py-20">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl">Looking for something specific?</h2>
            <p className="text-muted-foreground mt-4">
              Send us a reference photo on WhatsApp — our design studio can craft it to your weight
              and budget.
            </p>
            <a
              href={whatsappLink(`Hi! I'm looking for something in your ${collection.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-lux mt-8"
            >
              <MessageCircle className="size-4" /> WhatsApp Enquiry
            </a>
          </div>
        </section>
      </SiteLayout>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </>
  );
}
