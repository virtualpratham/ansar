import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { type DbProduct } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

export function DbProductCard({
  product,
  cover,
}: {
  product: DbProduct;
  cover: string | undefined;
}) {
  return (
    <article className="card-lux group overflow-hidden">
      <Link to="/piece/$pieceId" params={{ pieceId: product.id }} className="block overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt={product.title}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] group-hover:scale-108"
          />
        ) : (
          <div className="bg-muted aspect-[4/5] w-full" />
        )}
      </Link>
      <div className="p-5">
        <p className="eyebrow">{product.type}</p>
        <h3 className="mt-1 text-xl">
          <Link to="/piece/$pieceId" params={{ pieceId: product.id }}>
            {product.title}
          </Link>
        </h3>
        <p className="text-muted-foreground mt-1 text-sm">
          {[product.metal, product.weight].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-muted-foreground text-xs tracking-[0.16em] uppercase">
            Price on request
          </span>
          <a
            href={whatsappLink(`Hi, I'm interested in ${product.title}. Please share details.`)}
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
