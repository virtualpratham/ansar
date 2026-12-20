import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Phone, CalendarHeart } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useDbProduct, useSignedImages } from "@/lib/products";
import { collections } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/piece/$pieceId")({
  head: () => ({
    meta: [
      { title: "Jewellery Piece | Ansar Abhushan Kala Kendra" },
      { name: "description", content: "View specifications and photographs of this hand-finished jewellery piece and enquire on WhatsApp." },
      { property: "og:title", content: "Jewellery Piece | Ansar Abhushan Kala Kendra" },
      { property: "og:description", content: "Hallmarked jewellery from our Chakia showroom. Price on request." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PiecePage,
});

function PiecePage() {
  const { pieceId } = Route.useParams();
  const { data: product, isLoading } = useDbProduct(pieceId);
  const { data: signed } = useSignedImages(product?.images ?? []);
  const [active, setActive] = useState(0);

  if (isLoading) {
    return (
      <SiteLayout>
        <p className="text-muted-foreground mx-auto max-w-7xl px-4 py-24 text-sm">Loading piece…</p>
      </SiteLayout>
    );
  }

  if (!product) {
    return (
      <SiteLayout>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="text-4xl">Piece not found</h1>
          <p className="text-muted-foreground mt-4">This item may have been sold or removed.</p>
          <Link to="/collections" className="btn-lux mt-8">Browse collections</Link>
        </section>
      </SiteLayout>
    );
  }

  const collectionName = collections.find((c) => c.slug === product.collection)?.name ?? product.collection;
  const images = product.images;
  const activePath = images[active] ?? images[0];
  const cover = activePath ? signed?.[activePath] : undefined;

  const specs = [
    ["Metal", product.metal],
    ["Gross Weight", product.weight],
    ["Purity", product.purity],
    ["Diamond Details", product.diamond],
    ["Stone Details", product.stone],
    ["Availability", product.availability],
  ].filter(([, value]) => Boolean(value));

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 pt-10 text-xs tracking-[0.18em] uppercase">
        <Link to="/collections" className="text-muted-foreground hover:text-primary">Collections</Link>
        <span className="text-muted-foreground mx-2">/</span>
        <Link to="/collections/$slug" params={{ slug: product.collection }} className="text-muted-foreground hover:text-primary">
          {collectionName}
        </Link>
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-2">
        <div>
          <div className="card-lux overflow-hidden">
            {cover ? (
              <img src={cover} alt={product.title} className="aspect-[4/5] w-full object-cover" />
            ) : (
              <div className="bg-muted aspect-[4/5] w-full" />
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-5 grid grid-cols-4 gap-3">
              {images.map((path, i) => (
                <button
                  key={path}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-xl border ${i === active ? "border-primary" : "border-border"}`}
                >
                  {signed?.[path] ? (
                    <img src={signed[path]} alt={`${product.title} view ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover" />
                  ) : (
                    <div className="bg-muted aspect-square w-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow">{collectionName} · {product.type}</p>
          <h1 className="mt-3 text-4xl md:text-5xl">{product.title}</h1>
          <p className="mt-4 text-2xl">Price on request</p>
          <p className="text-muted-foreground mt-2 text-xs tracking-[0.18em] uppercase">
            Rates change with the daily gold price · WhatsApp us for today's quote
          </p>
          {product.description && (
            <p className="text-muted-foreground mt-6 leading-relaxed">{product.description}</p>
          )}

          {specs.length > 0 && (
            <dl className="border-border mt-8 divide-y rounded-2xl border">
              {specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-3.5 text-sm">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hi! I'm interested in ${product.title}. Please share today's price.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-lux"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <a href={site.phoneHref} className="btn-outline-lux">
              <Phone className="size-4" /> Call Now
            </a>
            <a
              href={whatsappLink(`Hi! I'd like to book a showroom visit to see ${product.title}.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-lux"
            >
              <CalendarHeart className="size-4" /> Book Visit
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
