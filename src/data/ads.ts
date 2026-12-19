export interface Ad {
  id: string;
  image: string;
  sponsor: string;
  headline: string;
  sub: string;
  cta: string;
  href: string;
  /** which catalogue category this is relevant to, for the in-catalogue sponsored row */
  category: "cars" | "parts" | "cosmetics";
}

export const ADS: Ad[] = [
  {
    id: "ad-mobis-parts",
    image: "/images/banners/hyundai-mobis-genuine-parts-collage.jpg",
    sponsor: "Hyundai Mobis",
    headline: "Genuine Mobis parts for Hyundai and Kia",
    sub: "Verified sellers only, shipped from Incheon",
    cta: "Shop parts",
    href: "/c/parts",
    category: "parts",
  },
  {
    id: "ad-bosch-parts",
    image: "/images/banners/bosch-parts-collage.jpg",
    sponsor: "Bosch",
    headline: "Bosch brake and electrical parts",
    sub: "New condition, direct fit, tested before dispatch",
    cta: "Shop brakes",
    href: "/c/parts?partType=Brakes",
    category: "parts",
  },
  {
    id: "ad-cosrx",
    image: "/images/banners/cosrx-collection.jpg",
    sponsor: "COSRX",
    headline: "COSRX bestsellers, restocked weekly",
    sub: "Toner pads, serums and repair creams for export",
    cta: "Shop COSRX",
    href: "/c/cosmetics?brand=COSRX",
    category: "cosmetics",
  },
  {
    id: "ad-cosrx-snail",
    image: "/images/banners/cosrx-snail-collection.jpg",
    sponsor: "COSRX",
    headline: "Low minimum order on skin care",
    sub: "Tiered pricing drops the more you buy",
    cta: "Shop skin care",
    href: "/c/cosmetics?cosmeticCategory=Skin+care",
    category: "cosmetics",
  },
  {
    id: "ad-beauty-of-joseon",
    image: "/images/banners/beauty-of-joseon-collection-1.webp",
    sponsor: "Beauty of Joseon",
    headline: "Korea's fastest-growing skin care export",
    sub: "Browse our full cosmetics catalogue",
    cta: "Shop cosmetics",
    href: "/c/cosmetics",
    category: "cosmetics",
  },
  {
    id: "ad-anua",
    image: "/images/banners/anua-heartleaf-collection.jpg",
    sponsor: "Anua",
    headline: "Heartleaf, the ingredient everyone is asking for",
    sub: "Verified sellers, landed price shown upfront",
    cta: "Shop cosmetics",
    href: "/c/cosmetics",
    category: "cosmetics",
  },
];

export function adsForCategory(category: "cars" | "parts" | "cosmetics" | "other", limit = 2): Ad[] {
  if (category === "other") return [];
  return ADS.filter((a) => a.category === category).slice(0, limit);
}
