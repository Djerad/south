export type ShippingMethod = "roro" | "container" | "box";

export interface Port {
  id: string;
  city: string;
  country: string;
  roro: number; // USD per car
  container: number; // USD per car
  box: number; // USD per box up to 20kg, for parts/cosmetics/other
}

export const PORTS: Port[] = [
  { id: "jebel-ali", city: "Jebel Ali", country: "UAE", roro: 1450, container: 1900, box: 85 },
  { id: "mombasa", city: "Mombasa", country: "Kenya", roro: 1750, container: 2200, box: 95 },
  { id: "durres", city: "Durrës", country: "Albania", roro: 1950, container: 2400, box: 90 },
  { id: "algiers", city: "Algiers", country: "Algeria", roro: 2100, container: 2600, box: 95 },
  { id: "iquique", city: "Iquique", country: "Chile", roro: 2300, container: 2700, box: 110 },
];

export const DEFAULT_PORT_ID = "jebel-ali";

export function getPort(id: string): Port {
  return PORTS.find((p) => p.id === id) ?? PORTS[0];
}
