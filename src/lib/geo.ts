/**
 * Guesses the visitor's country from the browser's IANA time zone, so the
 * "Deliver to" flag has a sensible first-visit default without ever asking
 * for location permission. Only needs to resolve to one of the 15
 * countries in src/data/ports.ts — anything else falls back to the
 * default port.
 */
const ZONE_TO_PORT_ID: Record<string, string> = {
  "Asia/Dubai": "jebel-ali",
  "Africa/Algiers": "algiers",
  "Africa/Tripoli": "misrata",
  "Africa/Nairobi": "mombasa",
  "Africa/Lagos": "lagos",
  "Africa/Dar_es_Salaam": "dar-es-salaam",
  "Africa/Accra": "tema",
  "Asia/Baghdad": "umm-qasr",
  "Asia/Amman": "aqaba",
  "Asia/Aden": "aden",
  "Asia/Karachi": "karachi",
  "Asia/Tbilisi": "poti",
  "Asia/Vladivostok": "vladivostok",
  "Europe/Moscow": "vladivostok",
  "Europe/Tirane": "durres",
  "America/Santiago": "iquique",
};

export function guessPortIdFromTimeZone(timeZone: string | undefined): string | undefined {
  if (!timeZone) return undefined;
  return ZONE_TO_PORT_ID[timeZone];
}

export function guessPortIdFromBrowser(): string | undefined {
  if (typeof Intl === "undefined") return undefined;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return guessPortIdFromTimeZone(tz);
  } catch {
    return undefined;
  }
}
