export type ShippingMethod = "roro" | "container" | "box";

export interface Port {
  id: string;
  city: string;
  country: string;
  /** ISO 3166-1 alpha-2, lowercase, for the flag-icons `fi fi-<iso2>` class */
  iso2: string;
  /** country dialling code, e.g. "+971" */
  phoneCode: string;
  roro: number; // USD per car
  container: number; // USD per car
  box: number; // USD per box up to 20kg, for parts/cosmetics/other
  /** [fastest, slowest] days at sea from Incheon, for display only */
  transitDays: [number, number];
}

export const PORTS: Port[] = [
  { id: "jebel-ali", city: "Jebel Ali", country: "UAE", iso2: "ae", phoneCode: "+971", roro: 1450, container: 1900, box: 85, transitDays: [18, 22] },
  { id: "mombasa", city: "Mombasa", country: "Kenya", iso2: "ke", phoneCode: "+254", roro: 1750, container: 2200, box: 95, transitDays: [25, 30] },
  { id: "durres", city: "Durrës", country: "Albania", iso2: "al", phoneCode: "+355", roro: 1950, container: 2400, box: 90, transitDays: [35, 40] },
  { id: "algiers", city: "Algiers", country: "Algeria", iso2: "dz", phoneCode: "+213", roro: 2100, container: 2600, box: 95, transitDays: [30, 35] },
  { id: "iquique", city: "Iquique", country: "Chile", iso2: "cl", phoneCode: "+56", roro: 2300, container: 2700, box: 110, transitDays: [35, 42] },
  { id: "lagos", city: "Lagos", country: "Nigeria", iso2: "ng", phoneCode: "+234", roro: 2150, container: 2650, box: 100, transitDays: [35, 40] },
  { id: "poti", city: "Poti", country: "Georgia", iso2: "ge", phoneCode: "+995", roro: 1700, container: 2150, box: 90, transitDays: [35, 40] },
  { id: "umm-qasr", city: "Umm Qasr", country: "Iraq", iso2: "iq", phoneCode: "+964", roro: 1600, container: 2050, box: 85, transitDays: [20, 25] },
  { id: "aqaba", city: "Aqaba", country: "Jordan", iso2: "jo", phoneCode: "+962", roro: 1850, container: 2300, box: 90, transitDays: [25, 30] },
  { id: "misrata", city: "Misrata", country: "Libya", iso2: "ly", phoneCode: "+218", roro: 2250, container: 2750, box: 105, transitDays: [32, 38] },
  { id: "aden", city: "Aden", country: "Yemen", iso2: "ye", phoneCode: "+967", roro: 1950, container: 2400, box: 95, transitDays: [20, 25] },
  { id: "dar-es-salaam", city: "Dar es Salaam", country: "Tanzania", iso2: "tz", phoneCode: "+255", roro: 1800, container: 2250, box: 92, transitDays: [25, 30] },
  { id: "tema", city: "Tema", country: "Ghana", iso2: "gh", phoneCode: "+233", roro: 2300, container: 2800, box: 108, transitDays: [38, 42] },
  { id: "karachi", city: "Karachi", country: "Pakistan", iso2: "pk", phoneCode: "+92", roro: 1500, container: 1950, box: 80, transitDays: [16, 20] },
  { id: "vladivostok", city: "Vladivostok", country: "Russia", iso2: "ru", phoneCode: "+7", roro: 900, container: 1200, box: 60, transitDays: [3, 5] },
];

export const DEFAULT_PORT_ID = "jebel-ali";

export function getPort(id: string): Port {
  return PORTS.find((p) => p.id === id) ?? PORTS[0];
}

export function getPortByCountryIso2(iso2: string): Port | undefined {
  return PORTS.find((p) => p.iso2 === iso2.toLowerCase());
}
