import { Link } from "@tanstack/react-router";
import { Heart, MessageCircle, Share2, Eye } from "lucide-react";
import { useState } from "react";
import { type Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export function ProductCard({ product, onQuickView }: { product: Product; onQuickView: (p: Product) => void }) {
  const [wished, setWished] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/product/${product.id}`;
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
    <article className="card-lux group overflow-hidden">
      <div className="relative overflow-hidden">
        <Link to="/product/$productId" params={{ productId: product.id }}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={900}
            height={1100}
            className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
          />
        </Link>
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            aria-label="Add to wishlist"
            onClick={() => setWished((v) => !v)}
            className="glass-panel grid size-9 place-items-center rounded-full"
          >
            <Heart className={`size-4 ${wished ? "fill-primary text-primary" : ""}`} />
          </button>
          <button aria-label="Share" onClick={share} className="glass-panel grid size-9 place-items-center rounded-full">
            <Share2 className="size-4" />
          </button>
        </div>
        <button
          onClick={() => onQuickView(product)}
          className="glass-panel absolute inset-x-3 bottom-3 flex translate-y-4 items-center justify-center gap-2 rounded-full py-2.5 text-[0.7rem] tracking-[0.2em] uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="size-4" /> Quick View
        </button>
      </div>

      <div className="p-5">
        <p className="eyebrow">{product.type}</p>
        <h3 className="mt-1 text-xl">
          <Link to="/product/$productId" params={{ productId: product.id }}>
            {product.name}
          </Link>
        </h3>
        <p className="text-muted-foreground mt-1 text-sm">
          {product.metal} · {product.weight}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-muted-foreground text-xs tracking-[0.16em] uppercase">Price on request</span>
          <a
            href={whatsappLink(`Hi, I'm interested in ${product.name} (${product.id}). Please share details.`)}
            target="_blank"
            rel="noreferrer"
            className="text-whatsapp inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase"
          >
            <MessageCircle className="size-4" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
