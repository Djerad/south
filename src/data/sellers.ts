export interface Seller {
  id: string;
  name: string;
  city: string;
  verified: boolean;
}

export const SELLERS: Seller[] = [
  { id: "demo-motors", name: "Demo Motors", city: "Incheon", verified: true },
  { id: "seoul-auto-demo", name: "Seoul Auto Demo", city: "Seoul", verified: true },
  { id: "demo-beauty", name: "Demo Beauty", city: "Incheon", verified: true },
];

export function getSeller(id: string): Seller {
  return SELLERS.find((s) => s.id === id) ?? SELLERS[0];
}
