import { Link } from "@tanstack/react-router";
import { X, MessageCircle } from "lucide-react";
import { type Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal>
      <button aria-label="Close" onClick={onClose} className="bg-ink/50 absolute inset-0 backdrop-blur-sm" />
      <div className="card-lux animate-scale-in relative z-10 grid max-h-[88vh] w-full max-w-3xl overflow-auto md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full max-h-[60vh] w-full object-cover"
        />
        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow">{product.collectionName}</p>
              <h3 className="mt-1 text-3xl">{product.name}</h3>
            </div>
            <button aria-label="Close" onClick={onClose} className="border-border shrink-0 rounded-full border p-2">
              <X className="size-4" />
            </button>
          </div>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{product.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div><dt className="eyebrow">Metal</dt><dd>{product.metal}</dd></div>
            <div><dt className="eyebrow">Weight</dt><dd>{product.weight}</dd></div>
            <div><dt className="eyebrow">Purity</dt><dd>{product.purity}</dd></div>
            <div><dt className="eyebrow">Availability</dt><dd>{product.availability}</dd></div>
          </dl>
          <p className="text-muted-foreground mt-6 text-xs tracking-[0.18em] uppercase">
            Price on request · rates vary with daily gold price
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hi, I'd like to know more about ${product.name} (${product.id}).`)}
              target="_blank"
              rel="noreferrer"
              className="btn-lux"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <Link to="/product/$productId" params={{ productId: product.id }} onClick={onClose} className="btn-outline-lux">
              Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
