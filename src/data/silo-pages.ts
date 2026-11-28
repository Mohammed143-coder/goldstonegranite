import { products, type Product } from "@/data/products";
import { getFeaturedProducts } from "@/lib/product-utils";

export interface SiloPage {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  intro: string;
  highlights: { label: string; detail: string }[];
  filter?: {
    colours?: string[];
    application?: string;
  };
  regions?: string[];
}

export const siloPages: SiloPage[] = [
  {
    slug: "best-granite-showroom-in-krishnagiri",
    eyebrow: "Krishnagiri Showroom",
    title: "Best Granite Showroom in Krishnagiri",
    metaTitle: "Best Granite Showroom in Krishnagiri",
    metaDescription:
      "Visit Goldstone Granites in Jagadevipalayam, Bargur Taluk, Krishnagiri — view full natural granite slabs under real light for homes and projects.",
    heroImage: "/images/showroom/showroom-01.jpg",
    heroAlt: "Granite slabs displayed upright under warm spotlights at Goldstone Granites",
    intro:
      "Choosing granite from a small sample rarely shows how a slab behaves across an entire kitchen or floor. At our Krishnagiri showroom on Thiruvannamalai Main Road, you can walk the racks, compare full-size slabs side by side, and select the exact material for your space.",
    highlights: [
      {
        label: "Full-Slab Viewing",
        detail: "Inspect natural veins, mineral grain, and surface polish on upright slabs before ordering.",
      },
      {
        label: "Curated Colour Range",
        detail: "Browse Black, White, Grey, Brown, Red, Blue, and Gold granites in one place.",
      },
      {
        label: "Practical Guidance",
        detail: "Honest recommendations matched to your room, lighting, and daily usage.",
      },
    ],
  },
  {
    slug: "latest-granites-showroom-in-krishnagiri",
    eyebrow: "New Arrivals & Collections",
    title: "Latest Granites Showroom in Krishnagiri",
    metaTitle: "Latest Granites Showroom in Krishnagiri",
    metaDescription:
      "Explore the latest granite colours, textures, and finishes at Goldstone Granites in Krishnagiri, Tamil Nadu.",
    heroImage: "/images/about/arch-01.jpg",
    heroAlt: "Architectural natural stone wall with dramatic raking light",
    intro:
      "Contemporary interiors call for stones with balanced movement, clean tones, and tactile finishes. Our Krishnagiri showroom brings together classic Indian granites alongside sought-after dark, white, and patterned varieties for modern homes and commercial spaces.",
    highlights: [
      {
        label: "Contemporary Tones",
        detail: "From deep Black Galaxy and Absolute Black to Viscount White and Steel Grey.",
      },
      {
        label: "Application-Ready",
        detail: "Varieties suited for kitchen islands, seamless flooring, staircases, and feature walls.",
      },
      {
        label: "In-Person Selection",
        detail: "Compare natural variation across slabs directly at our Jagadevipalayam yard.",
      },
    ],
  },
  {
    slug: "top-granite-exporter-in-krishnagiri",
    eyebrow: "Krishnagiri Granite Supply",
    title: "Granite Supplier & Exporter in Krishnagiri",
    metaTitle: "Top Granite Exporter in Krishnagiri",
    metaDescription:
      "Goldstone Granites supplies selected natural granite slabs from Krishnagiri, Tamil Nadu for domestic projects and export enquiries.",
    heroImage: "/images/showroom/yard-01.jpg",
    heroAlt: "Rows of polished granite slabs on A-frame racks at Goldstone Granites yard",
    intro:
      "Krishnagiri sits at the heart of South India's granite belt. From our showroom and yard in Bargur Taluk, Goldstone Granites supports architects, builders, and trade buyers looking for consistent slab selection and straightforward communication.",
    highlights: [
      {
        label: "Trade & Project Support",
        detail: "Structured enquiries for commercial, residential, and trade requirements.",
      },
      {
        label: "Consistent Inspection",
        detail: "Check slab finish, colour tone, and natural markings prior to dispatch.",
      },
      {
        label: "Direct Coordination",
        detail: "Clear communication via phone, WhatsApp, or in-person yard visits.",
      },
    ],
  },
  {
    slug: "wholesale-granite-supplier-in-south-india",
    eyebrow: "South India Wholesale",
    title: "Wholesale Granite Supplier in South India",
    metaTitle: "Wholesale Granite Supplier in South India",
    metaDescription:
      "Wholesale granite slabs from Krishnagiri serving Chennai, Coimbatore, Madurai, Salem, Kerala, Puducherry, Karnataka, and Andhra Pradesh.",
    heroImage: "/images/showroom/yard-01.jpg",
    heroAlt: "Wholesale granite slab inventory lined up in the Goldstone Granites yard",
    intro:
      "Goldstone Granites works with contractors, interior designers, dealers, and homeowners across South India. Located along Thiruvannamalai Main Road in Krishnagiri District, we make wholesale slab selection and project enquiries simple.",
    highlights: [
      {
        label: "Multi-State Reach",
        detail: "Serving Tamil Nadu, Kerala, Puducherry, Mandya, Shivamogga, and Andhra Pradesh.",
      },
      {
        label: "Bulk Requirement Support",
        detail: "Enquire for matching lots across flooring, staircases, and multi-unit kitchens.",
      },
      {
        label: "Transparent Quotes",
        detail: "Share your required square footage and location for current availability.",
      },
    ],
    regions: [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Salem",
      "Tiruchirappalli",
      "Erode",
      "Dharmapuri",
      "Tirunelveli",
      "Kochi",
      "Thiruvananthapuram",
      "Palakkad",
      "Puducherry",
      "Mandya",
      "Shivamogga",
      "Andhra Pradesh",
    ],
  },
  {
    slug: "factory-direct-granite-outlet-jagadevi-bargur",
    eyebrow: "Jagadevipalayam · Bargur",
    title: "Granite Outlet in Jagadevi, Bargur",
    metaTitle: "Factory Direct Granite Outlet in Jagadevi, Bargur",
    metaDescription:
      "Visit Goldstone Granites at S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam, Bargur Taluk, Krishnagiri District.",
    heroImage: "/images/showroom/showroom-01.jpg",
    heroAlt: "Goldstone Granites showroom floor in Jagadevipalayam, Bargur Taluk",
    intro:
      "Conveniently situated on Thiruvannamalai Main Road in Jagadevipalayam, Bargur Taluk, Goldstone Granites gives local homeowners and visiting contractors direct access to a curated yard of natural granite slabs.",
    highlights: [
      {
        label: "Accessible Highway Location",
        detail: "S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam, Bargur Taluk.",
      },
      {
        label: "Walk-In Slab Selection",
        detail: "Compare slabs in person without relying on small showroom swatches.",
      },
      {
        label: "Careful Loading",
        detail: "Support with slab handling and dispatch coordination to your project site.",
      },
    ],
  },
  {
    slug: "natural-stone-showroom-in-krishnagiri-tamil-nadu",
    eyebrow: "Krishnagiri · Tamil Nadu",
    title: "Natural Stone Showroom in Krishnagiri, Tamil Nadu",
    metaTitle: "Natural Stone Showroom in Krishnagiri, Tamil Nadu",
    metaDescription:
      "Explore natural granite and marble surfaces at Goldstone Granites in Krishnagiri, Tamil Nadu.",
    heroImage: "/images/hero/home-hero.jpg",
    heroAlt: "Polished natural stone slabs standing in a warmly lit showroom",
    intro:
      "Every natural stone slab carries a geological signature that engineered surfaces cannot replicate. At Goldstone Granites in Krishnagiri, Tamil Nadu, we present natural granite selected for architectural character and everyday durability.",
    highlights: [
      {
        label: "Natural Variation",
        detail: "Each slab is unique—examine its exact mineral pattern before you decide.",
      },
      {
        label: "Indoor & Outdoor Uses",
        detail: "Options suited for kitchens, living floors, staircases, vanities, and exteriors.",
      },
      {
        label: "Showroom Consultation",
        detail: "Guidance tailored to your space, light, and project scope.",
      },
    ],
  },
  {
    slug: "export-quality-polished-granite-showroom-krishnagiri",
    eyebrow: "Polished & Finished Slabs",
    title: "Polished Granite Showroom in Krishnagiri",
    metaTitle: "Export Quality Polished Granite Showroom in Krishnagiri",
    metaDescription:
      "Inspect mirror-polished and natural granite slabs in person at Goldstone Granites, Krishnagiri.",
    heroImage: "/images/gallery/floor-01.jpg",
    heroAlt: "Polished granite flooring reflecting warm architectural light",
    intro:
      "Surface finish transforms how a stone looks and feels. Our Krishnagiri showroom displays polished granite slabs under natural and warm showroom lighting so you can judge reflectivity, grain depth, and edge character firsthand.",
    highlights: [
      {
        label: "Surface Clarity",
        detail: "Inspect polish consistency and mineral depth across full slab surfaces.",
      },
      {
        label: "Rich Dark & Light Tones",
        detail: "High-contrast blacks, warm browns, crisp whites, and neutral greys.",
      },
      {
        label: "Confirm Specifications",
        detail: "Enquire directly for available finishes and slab thicknesses.",
      },
    ],
  },
  {
    slug: "top-demand-granite-varieties-for-flooring-and-kitchen",
    eyebrow: "Flooring & Kitchens",
    title: "Popular Granite Varieties for Flooring & Kitchen",
    metaTitle: "Top Demand Granite Varieties for Flooring and Kitchen",
    metaDescription:
      "Discover sought-after granite varieties for kitchen countertops and home flooring at Goldstone Granites, Krishnagiri.",
    heroImage: "/images/gallery/kitchen-01.jpg",
    heroAlt: "Kitchen featuring a dark polished granite countertop and backsplash",
    intro:
      "Kitchens and main floors see the most daily use in any home. Explore granite varieties widely chosen for their balanced tone, easy upkeep, and visual presence across worktops, islands, and living areas.",
    highlights: [
      {
        label: "Kitchen Worktops",
        detail: "Dense dark and speckled granites that pair cleanly with wood and matte cabinetry.",
      },
      {
        label: "Seamless Flooring",
        detail: "Light greys, whites, and warm tones that open up living rooms and corridors.",
      },
      {
        label: "Match Your Space",
        detail: "Shortlist varieties online, then inspect full slabs at our Krishnagiri yard.",
      },
    ],
    filter: { application: "Kitchen" },
  },
  {
    slug: "best-black-and-white-granite-slabs-for-kitchen-countertops",
    eyebrow: "Black & White Granites",
    title: "Black & White Granite Slabs for Kitchen Countertops",
    metaTitle: "Best Black and White Granite Slabs for Kitchen Countertops",
    metaDescription:
      "Compare Black Galaxy, Absolute Black, Viscount White, and White Galaxy granite slabs for kitchen countertops at Goldstone Granites.",
    heroImage: "/images/products/black-galaxy/hero.webp",
    heroAlt: "Black Galaxy granite slab with fine golden mineral sparkles",
    intro:
      "Black and white granites remain timeless choices for contemporary kitchens. Whether you want the deep uniform tone of Absolute Black, the golden fleck of Black Galaxy, or the flowing veins of Viscount White, seeing full slabs helps you strike the right contrast.",
    highlights: [
      {
        label: "Deep Blacks",
        detail: "Black Galaxy, Absolute Black, and Black Pearl for bold, high-contrast counters.",
      },
      {
        label: "Crisp Whites",
        detail: "Viscount White and White Galaxy for bright, airy kitchen islands.",
      },
      {
        label: "Side-by-Side Comparison",
        detail: "Compare light reflection and grain density in person at our showroom.",
      },
    ],
    filter: { colours: ["Black", "White"] },
  },
  {
    slug: "ready-stock-bulk-granite-slabs-for-builders-and-contractors",
    eyebrow: "Builders & Contractors",
    title: "Bulk Granite Slabs for Builders & Contractors",
    metaTitle: "Ready Stock Bulk Granite Slabs for Builders and Contractors",
    metaDescription:
      "Enquire about bulk granite slab availability for residential apartments, commercial buildings, and contractor projects at Goldstone Granites.",
    heroImage: "/images/showroom/yard-01.jpg",
    heroAlt: "Granite slab inventory ready for project inspection at Goldstone Granites",
    intro:
      "Multi-unit residential and commercial projects require reliable colour continuity and responsive coordination. Goldstone Granites supports builders, architects, and contractors with bulk slab enquiries from our Krishnagiri yard.",
    highlights: [
      {
        label: "Project-Scale Enquiries",
        detail: "Share your square-footage schedule for flooring, staircases, and countertops.",
      },
      {
        label: "Yard Inspection",
        detail: "Bring your site engineer or client to review available lots directly.",
      },
      {
        label: "Coordinated Dispatch",
        detail: "Support for loading and transport across confirmed South Indian routes.",
      },
    ],
    filter: { application: "Commercial Interiors" },
  },
  {
    slug: "direct-factory-granite-delivery-krishnagiri-to-andhra-mandya-shimoga",
    eyebrow: "Regional Supply",
    title: "Granite Supply: Krishnagiri to Andhra, Mandya & Shivamogga",
    metaTitle: "Granite Delivery from Krishnagiri to Andhra, Mandya & Shimoga",
    metaDescription:
      "Goldstone Granites in Krishnagiri serves buyers and contractors in Andhra Pradesh, Mandya, Shivamogga, Tamil Nadu, and Kerala.",
    heroImage: "/images/gallery/exterior-01.jpg",
    heroAlt: "Natural stone exterior cladding in warm architectural light",
    intro:
      "From our showroom in Jagadevipalayam, Bargur Taluk, Goldstone Granites serves homeowners and trade buyers across Tamil Nadu as well as regional enquiries from Mandya, Shivamogga, and Andhra Pradesh. Contact our team to confirm transport and dispatch options for your exact site.",
    highlights: [
      {
        label: "Karnataka & AP Routes",
        detail: "Serving enquiries from Mandya, Shivamogga, and confirmed Andhra Pradesh locations.",
      },
      {
        label: "Tamil Nadu & Kerala",
        detail: "Regular supply reach across Chennai, Coimbatore, Salem, Madurai, Kochi, and more.",
      },
      {
        label: "Confirm Before Ordering",
        detail: "Reach out with your site location and quantity to verify delivery logistics.",
      },
    ],
    regions: [
      "Mandya",
      "Shivamogga",
      "Andhra Pradesh",
      "Krishnagiri",
      "Dharmapuri",
      "Salem",
      "Chennai",
      "Coimbatore",
      "Kochi",
    ],
  },
];

export function getSiloPageBySlug(slug: string): SiloPage | undefined {
  return siloPages.find((p) => p.slug === slug);
}

/** Pick up to 4 matching products for a silo page using existing product data. */
export function getSiloProducts(page: SiloPage): Product[] {
  if (!page.filter) return getFeaturedProducts(4);
  const { colours, application } = page.filter;
  const matched = products.filter((p) => {
    const colourOk =
      !colours?.length ||
      colours.some((c) => c.toLowerCase() === p.colour.toLowerCase());
    const appOk =
      !application ||
      (p.applications ?? []).some(
        (a) => a.toLowerCase() === application.toLowerCase()
      );
    return colourOk && appOk;
  });
  return (matched.length > 0 ? matched : getFeaturedProducts(4)).slice(0, 4);
}
