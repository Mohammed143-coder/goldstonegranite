/**
 * Central business configuration for NATURAL STONES.
 *
 * IMPORTANT: Fields that are not verified are intentionally empty strings.
 * The UI automatically hides empty contact channels. Populate these values
 * (and only these) once verified — every CTA across the site lights up.
 */
export const business = {
  name: "GoldStone granites",
  legalName: "GoldStone Granites",
  category: "Granite & Natural Stone",
  tagline: "Stone that defines space.",
  description:
    "GoldStone Granites is a premier granite and natural stone showroom and wholesale supplier in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, serving customers across South India.",
  city: "Krishnagiri",
  region: "Jagadevipalayam, Bargur Tk, Krishnagiri Dt. Tamilnadu",
  state: "Tamil Nadu",
  country: "India",
  // Contact channels — UI hides empty values until populated.
  phone: "+919150650736",
  phoneDisplay: "+91 91506 50736",
  secondaryPhone: "+919443235016",
  secondaryPhoneDisplay: "+91 94432 35016",
  whatsapp: "+919150650736",
  email: "goldstonegranites123@gmail.com",
  // secondaryEmail: "[EMAIL_ADDRESS]",
  gstin: "33BJSPR8081A1ZY",
  founder: {
    name: "J. SHAMEEL AHAMED, B.E.,M.B.A.",
    role: "Managing Director",
  },
  address:
    "Thiruvannamalai Main Road, Jagadevipalayam, Bargur Tk, Krishnagiri Dt. Tamilnadu, India",
  openingHours: [] as string[],
  // Google Maps directions link — region/address query until Place ID is supplied.
  mapsUrl:"https://www.google.com/maps/place/GOLDSTONE+GRANITES/@12.4833266,78.3062527,17z/data=!3m1!4b1!4m6!3m5!1s0x3bac4baf39b341eb:0x3cea545a2ddd9c11!8m2!3d12.4833266!4d78.3088276!16s%2Fg%2F11z74yjvkk?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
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
    ? `Hello GoldStone,\n\nI am interested in ${productName}.\n\nI would like to know about availability and pricing. Checking from website`
    : "Hello GoldStone,\n\nI would like to know about availability and pricing for granite slabs. Checking from website";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export interface SocialLink {
  key: "youtube"| "instagram" | "facebook" | "google" | "pinterest" | "threads"  ;
  label: string;
  ariaLabel: string;
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    key: "youtube",
    label: "YouTube",
    ariaLabel: "Goldstone Granites on YouTube",
    href: "https://www.youtube.com/@Goldstone_Granites",
  },
  {
    key: "instagram",
    label: "Instagram",
    ariaLabel: "Goldstone Granites on Instagram",
    href: "https://www.instagram.com/goldstone_granites/reels/",
  },
  {
    key: "facebook",
    label: "Facebook",
    ariaLabel: "Goldstone Granites on Facebook",
    href: "https://www.facebook.com/profile.php?id=61589440536782",
  },
  {
    key: "google",
    label: "Google Maps",
    ariaLabel: "Goldstone Granites on Google Maps",
    href: "https://share.google/JlGJ7Rnij0I9lSlPD",
  },
  {
    key: "pinterest",
    label: "Pinterest",
    ariaLabel: "Goldstone Granites on Pinterest",
    href: "https://in.pinterest.com/goldstonegranites123/",
  },
  {
    key: "threads",
    label: "Threads",
    ariaLabel: "Goldstone Granites on Threads",
    href: "https://www.threads.com/@goldstone_granites",
  },
  
  
] as const;
