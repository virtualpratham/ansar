import type { DbProduct } from "./products";
import { collections } from "./catalog";

export type ProductDraft = Omit<DbProduct, "id"> & { id?: string };

export function emptyDraft(): ProductDraft {
  return {
    title: "",
    collection: collections[0]?.slug ?? "gold",
    type: "Necklace",
    metal: "",
    purity: "",
    diamond: "",
    stone: "",
    weight: "",
    availability: "In stock at showroom",
    description: "",
    images: [],
    published: true,
    sort_order: 0,
  };
}
