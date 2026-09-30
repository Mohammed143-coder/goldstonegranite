/**
 * Central business configuration for PERFECT STONES.
 *
 * IMPORTANT: Fields that are not verified are intentionally empty strings.
 * The UI automatically hides empty contact channels. Populate these values
 * (and only these) once verified — every CTA across the site lights up.
 */
export const business = {
  name: "Perfect Stones",
  legalName: "PERFECT STONES",
  category: "Granite & Natural Stone",
  tagline: "Stone that makes the space.",
  description:
    "Perfect Stones is a granite and natural stone supplier and showroom serving homes, interiors and projects in and around Krishnagiri, Tamil Nadu. Explore a carefully selected range of granite slabs by colour, finish and application.",
  city: "Krishnagiri",
  region: "Krishnagiri – Shoolagiri",
  state: "Tamil Nadu",
  country: "India",
  // Contact channels — intentionally empty until verified. UI hides empty values.
  phone: "",
  phoneDisplay: "",
  whatsapp: "", // international format, e.g. "91XXXXXXXXXX"
  email: "",
  address: "",
  openingHours: [] as string[],
  // Google Maps directions link — region-level only, no fabricated address.
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Perfect+Stones+granite+Shoolagiri+Krishnagiri+Tamil+Nadu",
  serviceArea: [
    "Krishnagiri",
    "Shoolagiri",
    "Hosur",
    "Dharmapuri",
    "Bengaluru nearby regions",
  ],
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

/** WhatsApp deep-link with prefilled message. Returns null when unconfigured. */
export function whatsappUrl(productName?: string): string | null {
  if (!business.whatsapp) return null;
  const message = productName
    ? `Hello Perfect Stones,\n\nI am interested in ${productName}.\n\nI would like to know about availability and pricing.`
    : "Hello Perfect Stones,\n\nI would like to know about availability and pricing for granite slabs.";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
