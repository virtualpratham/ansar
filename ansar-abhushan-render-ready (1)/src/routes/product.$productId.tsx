import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Phone, CalendarHeart, RotateCcw, ZoomIn, Share2, Heart } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getProduct, productsOf } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/product/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable | Ansar Abhushan Kala Kendra" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const title = `${product.name} — ${product.collectionName} | Ansar Abhushan Kala Kendra`;
    const description = `${product.name} in ${product.metal}, ${product.weight}, ${product.purity}. Enquire on WhatsApp or visit our showroom.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [wished, setWished] = useState(false);
  const related = productsOf(product.collection).filter((p) => p.id !== product.id).slice(0, 3);

  const specs = [
    ["Metal", product.metal],
    ["Gross Weight", product.weight],
    ["Purity", product.purity],
    ["Diamond Details", product.diamond],
    ["Stone Details", product.stone],
    ["Availability", product.availability],
  ] as const;

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url });
        return;
      } catch {
        /* dismissed */
      }
    }
    await navigator.clipboard.writeText(url);
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 pt-10 text-xs tracking-[0.18em] uppercase">
        <Link to="/collections" className="text-muted-foreground hover:text-primary">Collections</Link>
        <span className="text-muted-foreground mx-2">/</span>
        <Link to="/collections/$slug" params={{ slug: product.collection }} className="text-muted-foreground hover:text-primary">
          {product.collectionName}
        </Link>
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-2">
        <div>
          <div
            className="card-lux relative overflow-hidden"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <img
              src={product.image}
              alt={product.name}
              width={900}
              height={1100}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700"
              style={{ transform: `rotate(${angle}deg) scale(${zoom ? 1.35 : 1})` }}
            />
            <span className="glass-panel absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.65rem] tracking-[0.2em] uppercase">
              <ZoomIn className="size-3.5" /> Hover to zoom
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setAngle((a) => a + 45)}
              className="btn-outline-lux"
            >
              <RotateCcw className="size-4" /> 360° View
            </button>
            <input
              type="range"
              min={0}
              max={360}
              value={angle % 360}
              onChange={(e) => setAngle(Number(e.target.value))}
              aria-label="Rotate product"
              className="accent-primary flex-1"
            />
          </div>

          <div className="mt-5 grid grid-cols-4 gap-3">
            {[0, 90, 180, 270].map((a) => (
              <button key={a} onClick={() => setAngle(a)} className="overflow-hidden rounded-xl border border-border">
                <img
                  src={product.image}
                  alt={`${product.name} view ${a}°`}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                  style={{ transform: `rotate(${a}deg)` }}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">{product.collectionName} · {product.type}</p>
          <h1 className="mt-3 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl">Price on request</p>
          <p className="text-muted-foreground mt-2 text-xs tracking-[0.18em] uppercase">
            Rates change with the daily gold price · WhatsApp us for today's quote
          </p>
          <p className="text-muted-foreground mt-6 leading-relaxed">{product.description}</p>

          <dl className="border-border mt-8 divide-y rounded-2xl border">
            {specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-3.5 text-sm">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hi! I'm interested in ${product.name} (${product.id}). Please share today's price.`)}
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
              href={whatsappLink(`Hi! I'd like to book a showroom visit to see ${product.name} (${product.id}).`)}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-lux"
            >
              <CalendarHeart className="size-4" /> Book Visit
            </a>
          </div>

          <div className="text-muted-foreground mt-6 flex gap-6 text-xs tracking-[0.16em] uppercase">
            <button onClick={() => setWished((v) => !v)} className="hover:text-primary inline-flex items-center gap-2">
              <Heart className={`size-4 ${wished ? "fill-primary text-primary" : ""}`} />
              {wished ? "Wishlisted" : "Wishlist"}
            </button>
            <button onClick={share} className="hover:text-primary inline-flex items-center gap-2">
              <Share2 className="size-4" /> Share
            </button>
          </div>
        </div>
      </section>

      <section className="surface-beige py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="eyebrow">You may also like</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Related pieces</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} to="/product/$productId" params={{ productId: p.id }} className="card-lux group overflow-hidden">
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="text-muted-foreground mt-1 text-xs tracking-[0.16em] uppercase">Price on request</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
