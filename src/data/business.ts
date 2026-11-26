/**
 * Central business configuration for GOLDSTONE GRANITES.
 *
 * IMPORTANT: Fields that are not verified are intentionally empty strings.
 * The UI automatically hides empty contact channels. Populate these values
 * (and only these) once verified — every CTA across the site lights up.
 */
export const business = {
  name: "Goldstone Granites",
  legalName: "Goldstone Granites",
  category: "Granite, Marble & Natural Stone",
  tagline: "Stone that defines space.",
  description:
    "Goldstone Granites is a granite, marble and natural stone showroom and wholesale supplier in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, serving customers across South India.",
  city: "Krishnagiri",
  region: "Jagadevipalayam, Bargur Taluk, Krishnagiri",
  state: "Tamil Nadu",
  country: "India",
  // Contact channels — UI hides empty values until populated.
  phone: "+918072770837",
  phoneDisplay: "+91 80727 70837",
  whatsapp: "918072770837", // international format, e.g. "91XXXXXXXXXX"
  email: "info@coderzweb.in",
  address:
    "S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, India",
  openingHours: [] as string[],
  // Google Maps directions link — region/address query until Place ID is supplied.
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Goldstone+Granites+Jagadevipalayam+Bargur+Krishnagiri+Tamil+Nadu",
  serviceArea: [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Salem",
    "Tiruchirappalli",
    "Erode",
    "Dharmapuri",
    "Tirunelveli",
    "Tiruvannamalai",
    "Villupuram",
    "Thoothukudi",
    "Cuddalore",
    "Puducherry",
    "Kerala",
    "Kochi",
    "Thiruvananthapuram",
    "Palakkad",
    "Mandya",
    "Shivamogga",
    "Andhra Pradesh",
  ],
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

/** WhatsApp deep-link with prefilled message. Returns null when unconfigured. */
export function whatsappUrl(productName?: string): string | null {
  if (!business.whatsapp) return null;
  const message = productName
    ? `Hello Goldstone Granites,\n\nI am interested in ${productName}.\n\nI would like to know about availability and pricing.`
    : "Hello Goldstone Granites,\n\nI would like to know about availability and pricing for granite slabs.";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
