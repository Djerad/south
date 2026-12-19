export type ListingStatus =
  | "Draft"
  | "Available"
  | "Waiting for approval"
  | "Reserved"
  | "Sold"
  | "Rejected";

export type PartCondition = "new" | "used";
export type PartType = "Lighting" | "Brakes" | "Body" | "Engine and transmission";

export interface Part {
  id: string;
  kind: "part";
  category: "parts";
  title: string;
  sku: string;
  brand?: string;
  partType: PartType;
  condition: PartCondition;
  side?: "Left" | "Right" | "Front" | "Rear";
  price: number;
  sellerId: string;
  city: string;
  photos: string[];
  /** true for 3D/CGI renders rather than photographs — see MISSING_IMAGES.md */
  isRender?: boolean;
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
    partType: "Lighting",
    condition: "used",
    side: "Left",
    price: 180,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/headlight-1.jpg"],
    photoCount: 9,
    verified: true,
    status: "Available",
    unitsPerBox: 10,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2021" }],
    description: "Left side LED headlight assembly, direct fit. Tested and packed for export.",
  },
  {
    id: "part-headlight-right",
    kind: "part",
    category: "parts",
    title: "LED headlight, right",
    sku: "DEMO-92102",
    partType: "Lighting",
    condition: "used",
    side: "Right",
    price: 180,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/headlight-1.jpg"],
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
    partType: "Engine and transmission",
    condition: "used",
    price: 95,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/alternator-1.jpg"],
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
    partType: "Brakes",
    condition: "new",
    side: "Front",
    price: 70,
    sellerId: "seoul-auto-demo",
    city: "Seoul",
    photos: ["/images/parts/brake-disc-1.jpg"],
    photoCount: 4,
    verified: true,
    status: "Available",
    unitsPerBox: 8,
    minQty: 1,
    fitsCars: [{ make: "Kia", model: "Morning", years: "2020 to 2022" }],
    description: "Pair of front brake discs, OEM size, new condition.",
  },
  {
    id: "part-brake-pads",
    kind: "part",
    category: "parts",
    title: "Front brake pads, set",
    sku: "DEMO-51988",
    partType: "Brakes",
    condition: "new",
    side: "Front",
    price: 55,
    sellerId: "seoul-auto-demo",
    city: "Seoul",
    photos: ["/images/parts/brake-pads-1.jpg"],
    photoCount: 6,
    verified: true,
    status: "Available",
    unitsPerBox: 10,
    minQty: 1,
    fitsCars: [{ make: "Kia", model: "Sportage", years: "2019 to 2023" }],
    description: "Full set of front brake pads, ceramic compound, new condition.",
  },
  {
    id: "part-brake-caliper",
    kind: "part",
    category: "parts",
    title: "Brake caliper, front",
    sku: "HIMANDO-10452",
    brand: "Hi-Mando",
    partType: "Brakes",
    condition: "new",
    side: "Front",
    price: 120,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/brake-caliper-himando-1.jpg"],
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 6,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2021 to 2023" }],
    description: "Genuine Hi-Mando brake caliper, new in box.",
  },
  {
    id: "part-front-bumper",
    kind: "part",
    category: "parts",
    title: "Front bumper cover",
    sku: "DEMO-60214",
    partType: "Body",
    condition: "used",
    side: "Front",
    price: 140,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/front-bumper-1.jpg"],
    photoCount: 4,
    verified: true,
    status: "Available",
    unitsPerBox: 2,
    minQty: 1,
    fitsCars: [{ make: "Chevrolet", model: "Trailblazer", years: "2021 to 2023" }],
    description: "Front bumper cover, primed, minor shelf wear.",
  },
  {
    id: "part-engine-assembly",
    kind: "part",
    category: "parts",
    title: "Engine assembly, 2.0 diesel",
    sku: "DEMO-70011",
    partType: "Engine and transmission",
    condition: "used",
    price: 2450,
    sellerId: "demo-motors",
    city: "Incheon",
    photos: ["/images/parts/engine-assembly-1.jpg"],
    isRender: true,
    photoCount: 6,
    verified: true,
    status: "Available",
    unitsPerBox: 1,
    minQty: 1,
    fitsCars: [{ make: "Hyundai", model: "Tucson", years: "2019 to 2022" }],
    description: "Complete 2.0 diesel engine assembly, low mileage, compression tested.",
  },
  {
    id: "part-gearbox",
    kind: "part",
    category: "parts",
    title: "Automatic gearbox, 6-speed",
    sku: "DEMO-71340",
    partType: "Engine and transmission",
    condition: "used",
    price: 980,
    sellerId: "seoul-auto-demo",
    city: "Seoul",
    photos: ["/images/parts/gearbox-1.jpg"],
    isRender: true,
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 1,
    minQty: 1,
    fitsCars: [{ make: "Kia", model: "Sportage", years: "2017 to 2022" }],
    description: "6-speed automatic transmission, tested, no fault codes.",
  },
];

export function getPart(id: string): Part | undefined {
  return PARTS.find((p) => p.id === id);
}
