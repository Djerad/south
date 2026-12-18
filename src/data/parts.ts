export type ListingStatus =
  | "Draft"
  | "Available"
  | "Waiting for approval"
  | "Reserved"
  | "Sold"
  | "Rejected";

export interface Part {
  id: string;
  kind: "part";
  category: "parts";
  title: string;
  sku: string;
  price: number;
  sellerId: string;
  photoCount: number;
  verified: boolean;
  status: ListingStatus;
  unitsPerBox: number;
  minQty: number;
  fitsCars: { make: string; model: string; years: string }[];
  description: string;
  rejectionReason?: string;
  submittedAgo?: string;
}

export const PARTS: Part[] = [
  {
    id: "part-headlight-left",
    kind: "part",
    category: "parts",
    title: "LED headlight, left",
    sku: "DEMO-92101",
    price: 180,
    sellerId: "demo-motors",
    photoCount: 9,
    verified: true,
    status: "Available",
    unitsPerBox: 10,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2021" }],
    description:
      "Left side LED headlight assembly, direct fit. Tested and packed for export.",
  },
  {
    id: "part-headlight-right",
    kind: "part",
    category: "parts",
    title: "LED headlight, right",
    sku: "DEMO-92102",
    price: 180,
    sellerId: "demo-motors",
    photoCount: 6,
    verified: true,
    status: "Rejected",
    unitsPerBox: 10,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2021" }],
    description: "Right side LED headlight assembly, direct fit.",
    rejectionReason: "Add a photo of the part number",
  },
  {
    id: "part-alternator",
    kind: "part",
    category: "parts",
    title: "Alternator",
    sku: "DEMO-37300",
    price: 95,
    sellerId: "demo-motors",
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 12,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2019 to 2021" }],
    description: "Rebuilt alternator, bench tested before dispatch.",
  },
  {
    id: "part-brake-discs",
    kind: "part",
    category: "parts",
    title: "Front brake discs, pair",
    sku: "DEMO-51712",
    price: 70,
    sellerId: "seoul-auto-demo",
    photoCount: 4,
    verified: true,
    status: "Available",
    unitsPerBox: 8,
    minQty: 1,
    fitsCars: [{ make: "Kia", model: "Morning", years: "2020 to 2022" }],
    description: "Pair of front brake discs, OEM size, new condition.",
  },
];

export function getPart(id: string): Part | undefined {
  return PARTS.find((p) => p.id === id);
}
