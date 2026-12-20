import gold from "@/assets/cat-gold.jpg";
import diamond from "@/assets/cat-diamond.jpg";
import bridal from "@/assets/cat-bridal.jpg";
import silver from "@/assets/cat-silver.jpg";
import daily from "@/assets/cat-daily.jpg";
import temple from "@/assets/cat-temple.jpg";
import kids from "@/assets/cat-kids.jpg";
import men from "@/assets/cat-men.jpg";
import gift from "@/assets/cat-gift.jpg";

export type Product = {
  id: string;
  name: string;
  collection: string;
  collectionName: string;
  type: string;
  price: number;
  image: string;
  metal: string;
  weight: string;
  purity: string;
  diamond: string;
  stone: string;
  availability: string;
  description: string;
};

export type Collection = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  metal: string;
  purity: string;
};

export const collections: Collection[] = [
  {
    slug: "gold",
    name: "Gold Jewellery",
    short: "Hallmarked 22K heirlooms",
    description:
      "Hallmarked 22K gold necklaces, chains, bangles and earrings, hand-finished by our karigars in the traditions of Nakshi and Jadau work.",
    image: gold,
    metal: "22K Yellow Gold",
    purity: "916 BIS Hallmarked",
  },
  {
    slug: "diamond",
    name: "Diamond Jewellery",
    short: "IGI certified brilliance",
    description:
      "Solitaires and everyday diamond pieces set in 18K gold, each stone IGI or GIA certified for cut, colour and clarity.",
    image: diamond,
    metal: "18K Gold",
    purity: "750 BIS Hallmarked",
  },
  {
    slug: "bridal",
    name: "Bridal Collection",
    short: "For the wedding of a lifetime",
    description:
      "Complete bridal sets — chokers, long haars, vanki, maang tikka and bangles — designed with your muhurat, saree and family traditions in mind.",
    image: bridal,
    metal: "22K Gold with Kundan",
    purity: "916 BIS Hallmarked",
  },
  {
    slug: "silver",
    name: "Silver Jewellery",
    short: "925 sterling & oxidised art",
    description:
      "Sterling silver anklets, jhumkas and pooja articles — oxidised, antique and high-polish finishes for daily elegance and gifting.",
    image: silver,
    metal: "925 Sterling Silver",
    purity: "925 Hallmarked",
  },
  {
    slug: "daily-wear",
    name: "Daily Wear",
    short: "Light, lasting, effortless",
    description:
      "Featherlight chains, studs and slim bangles built for office days and long wear, with secure clasps and rounded finishes.",
    image: daily,
    metal: "18K / 22K Gold",
    purity: "BIS Hallmarked",
  },
  {
    slug: "temple",
    name: "Temple Jewellery",
    short: "South Indian sacred motifs",
    description:
      "Lakshmi kasu malai, vanki and jhumkas rendered in antique gold finish with ruby and emerald accents — the grammar of South Indian celebration.",
    image: temple,
    metal: "22K Antique Gold",
    purity: "916 BIS Hallmarked",
  },
  {
    slug: "kids",
    name: "Kids Collection",
    short: "Tiny treasures, safe finishes",
    description:
      "Baby bangles, nazariya, tiny pendants and first earrings — smooth edges, skin-safe finishes and adjustable sizing.",
    image: kids,
    metal: "18K Gold",
    purity: "750 BIS Hallmarked",
  },
  {
    slug: "mens",
    name: "Men's Jewellery",
    short: "Bold, restrained, refined",
    description:
      "Cuban chains, signet rings, kadas and bracelets with matte and high-polish contrasts for a modern, confident presence.",
    image: men,
    metal: "22K Gold",
    purity: "916 BIS Hallmarked",
  },
  {
    slug: "gift",
    name: "Gift Collection",
    short: "Ready to celebrate",
    description:
      "Curated pendants, coins and bracelets under thoughtful price points, presented in our signature ivory and gold gifting box.",
    image: gift,
    metal: "Gold / Silver",
    purity: "BIS Hallmarked",
  },
];

const NAMES: Record<string, string[]> = {
  gold: ["Ratnavali Haar", "Kanaka Bangle", "Meenakari Jhumka", "Suvarna Chain", "Anjali Pendant", "Rajwada Choker"],
  diamond: ["Solitaire Aura Ring", "Nakshatra Studs", "Ilaya Tennis Bracelet", "Chandra Pendant", "Riva Line Ring", "Dewdrop Necklace"],
  bridal: ["Vivaha Choker Set", "Kalyani Long Haar", "Maang Tikka Ruhi", "Vanki Aramudi", "Bridal Kada Pair", "Mangalsutra Amrita"],
  silver: ["Payal Nupura", "Oxidised Jhumka", "Tribal Cuff", "Silver Pooja Diya", "Chandi Toe Rings", "Antique Hasli"],
  "daily-wear": ["Feather Chain", "Everyday Huggies", "Slim Kada", "Office Stud Pair", "Minimal Bar Pendant", "Rope Bracelet"],
  temple: ["Lakshmi Kasu Malai", "Temple Jhumka", "Vanki Armlet", "Ruby Nagas Necklace", "Deity Pendant", "Antique Oddiyanam"],
  kids: ["Baby Nazariya", "First Gold Studs", "Tiny Heart Pendant", "Adjustable Baby Kada", "Kids Charm Chain", "Little Star Ring"],
  mens: ["Cuban Link Chain", "Signet Ring Veer", "Matte Gold Kada", "Rudra Bracelet", "Classic Band", "Dial Pendant"],
  gift: ["Gift Pendant Bloom", "Gold Coin 2g", "Gifting Bracelet", "Pearl Drop Set", "Silver Coin 10g", "Charm Pendant"],
};

const TYPES: string[] = ["Necklace", "Bangle", "Earrings", "Chain", "Pendant", "Ring"];
const BASE_PRICE: number[] = [148000, 92000, 46500, 68000, 24500, 132000];

export const products: Product[] = collections.flatMap((c) =>
  (NAMES[c.slug] ?? []).map((name, i) => ({
    id: `${c.slug}-${i + 1}`,
    name,
    collection: c.slug,
    collectionName: c.name,
    type: TYPES[i % TYPES.length] ?? "Necklace",
    price: Math.round(((BASE_PRICE[i % BASE_PRICE.length] ?? 50000) * (c.slug === "silver" ? 0.06 : c.slug === "kids" ? 0.25 : 1)) / 100) * 100,
    image: c.image,
    metal: c.metal,
    weight: `${(6 + i * 3.4).toFixed(2)} g`,
    purity: c.purity,
    diamond:
      c.slug === "diamond" || c.slug === "bridal"
        ? `${(0.28 + i * 0.12).toFixed(2)} ct · VVS clarity · EF colour`
        : "Not applicable",
    stone:
      c.slug === "temple" || c.slug === "bridal"
        ? "Burmese ruby & emerald accents"
        : c.slug === "silver"
          ? "Turquoise accent"
          : "None",
    availability: i % 4 === 3 ? "Made to order · 10–14 days" : "In stock at showroom",
    description: `${name} from our ${c.name} — ${c.short.toLowerCase()}. Hand-finished, hallmark certified and offered with lifetime exchange and free cleaning at our showroom.`,
  })),
);

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function productsOf(slug: string) {
  return products.filter((p) => p.collection === slug);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
