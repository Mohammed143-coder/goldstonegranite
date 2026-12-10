/**
 * Central business configuration for NATURAL STONES.
 *
 * IMPORTANT: Fields that are not verified are intentionally empty strings.
 * The UI automatically hides empty contact channels. Populate these values
 * (and only these) once verified — every CTA across the site lights up.
 */
export const business = {
  name: "Natural Stones",
  legalName: "Natural Stones",
  category: "Granite & Natural Stone",
  tagline: "Stone that defines space.",
  description:
    "Natural Stones is a premier granite and natural stone showroom and wholesale supplier in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, serving customers across South India.",
  city: "Krishnagiri",
  region: "Jagadevipalayam, Bargur Taluk, Krishnagiri",
  state: "Tamil Nadu",
  country: "India",
  // Contact channels — UI hides empty values until populated.
  phone: "+918072770837",
  phoneDisplay: "+91 80727 70837",
  secondaryPhone: "",
  secondaryPhoneDisplay: "",
  whatsapp: "918072770837", // international format, e.g. "91XXXXXXXXXX"
  email: "info@coderzweb.in",
  secondaryEmail: "junaithdedhai2001@gmail.com",
  gstin: "33BJSPR8081A1ZY",
  founder: {
    name: "J. Shameel Ahamed, B.E., M.B.A.",
    role: "Managing Director",
  },
  address:
    "S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam, Bargur Tk, Krishnagiri Dt., Tamil Nadu, India",
  openingHours: [] as string[],
  // Google Maps directions link — region/address query until Place ID is supplied.
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Natural+Stones+Jagadevipalayam+Bargur+Krishnagiri+Tamil+Nadu",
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
    ? `Hello Natural Stones,\n\nI am interested in ${productName}.\n\nI would like to know about availability and pricing. Checking from website`
    : "Hello Natural Stones,\n\nI would like to know about availability and pricing for granite slabs. Checking from website";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
