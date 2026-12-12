import { business } from "@/data/business";

export type MaterialCategory = "granite" | "marble" | "tiles";

export type ProductRangeSlug =
  | "rough-blocks"
  | "gangsaw-slabs"
  | "cutter-slabs"
  | "countertops"
  | "granite-tiles"
  | "monuments"
  | "pool-copings"
  | "steps-and-treads";

export interface MaterialOption {
  slug: MaterialCategory;
  label: string;
}

export interface ProductRangeItem {
  slug: ProductRangeSlug;
  title: string;
  image: string;
  alt: string;
  defaultMaterial: MaterialCategory;
  href: string;
}

export interface CollectionNavItem {
  label: string;
  href: string;
}

export interface CollectionNavCategory {
  slug: MaterialCategory;
  label: string;
  items: CollectionNavItem[];
}

export function collectionHref(
  category?: MaterialCategory,
  range?: ProductRangeSlug
): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (range) params.set("range", range);
  const qs = params.toString();
  return qs ? `/products/?${qs}` : "/products/";
}

export const MATERIAL_CATEGORIES: MaterialOption[] = [
  { slug: "granite", label: "Granite" },
  { slug: "marble", label: "Marble" },
  { slug: "tiles", label: "Tiles" },
];

export const PRODUCT_RANGE: ProductRangeItem[] = [
  {
    slug: "rough-blocks",
    title: "Rough Blocks",
    image: "/images/product-range/rough-blocks.webp",
    alt: `Quarried rough granite blocks supplied from ${business.legalName} yard in Jagadevipalayam, Bargur, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "rough-blocks"),
  },
  {
    slug: "gangsaw-slabs",
    title: "Gangsaw Slabs",
    image: "/images/product-range/gangsaw-slabs.webp",
    alt: `Polished granite gangsaw slabs at ${business.legalName} showroom in Jagadevipalayam, Bargur, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "gangsaw-slabs"),
  },
  {
    slug: "cutter-slabs",
    title: "Cutter Slabs",
    image: "/images/product-range/cutter-slabs.webp",
    alt: `Vertical polished granite cutter slabs stocked at ${business.legalName}, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "cutter-slabs"),
  },
  {
    slug: "countertops",
    title: "Countertops",
    image: "/images/product-range/countertops.webp",
    alt: `Precision-cut granite kitchen countertops at ${business.legalName} showroom, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "countertops"),
  },
  {
    slug: "granite-tiles",
    title: "Granite Tiles",
    image: "/images/product-range/granite-tiles.webp",
    alt: `Calibrated polished granite floor tiles at ${business.legalName}, Jagadevipalayam, Krishnagiri`,
    defaultMaterial: "tiles",
    href: collectionHref("tiles", "granite-tiles"),
  },
  {
    slug: "monuments",
    title: "Monuments",
    image: "/images/product-range/monuments.webp",
    alt: `Mirror-polished black granite monuments crafted for wholesale buyers at ${business.legalName}, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "monuments"),
  },
  {
    slug: "pool-copings",
    title: "Pool Copings",
    image: "/images/product-range/pool-copings.webp",
    alt: `Bullnose granite pool coping stones for builders and architects at ${business.legalName}, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "pool-copings"),
  },
  {
    slug: "steps-and-treads",
    title: "Steps & Treads",
    image: "/images/product-range/steps-and-treads.webp",
    alt: `Anti-skid flamed granite stair steps and treads supplied by ${business.legalName}, Krishnagiri`,
    defaultMaterial: "granite",
    href: collectionHref("granite", "steps-and-treads"),
  },
];

export const COLLECTION_NAV_MENU: CollectionNavCategory[] = [
  {
    slug: "granite",
    label: "Granite",
    items: [
      { label: "All Shades", href: collectionHref("granite") },
      ...PRODUCT_RANGE.map((item) => ({
        label: item.title,
        href: collectionHref("granite", item.slug),
      })),
    ],
  },
  {
    slug: "marble",
    label: "Marble",
    items: [
      
      { label: "All Marble Shades", href: collectionHref("marble") },
      {
        label: "Rough Blocks",
        href: collectionHref("marble", "rough-blocks"),
      },
      {
        label: "Gangsaw Slabs",
        href: collectionHref("marble", "gangsaw-slabs"),
      },
      {
        label: "Cutter Slabs",
        href: collectionHref("marble", "cutter-slabs"),
      },
      {
        label: "monuments",
        href: collectionHref("marble", "granite-tiles"),
      },
    ],
  },
  {
    slug: "tiles",
    label: "Tiles",
    items: [
      { label: "All Tiles", href: collectionHref("tiles") },
      // {
      //   label: "Granite Tiles",
      //   href: collectionHref("tiles", "granite-tiles"),
      // },
      {
        label: "Steps & Treads",
        href: collectionHref("tiles", "steps-and-treads"),
      },
      // {
      //   label: "Pool Copings",
      //   href: collectionHref("tiles", "pool-copings"),
      // },
    ],
  },
];
