/**
 * Gallery data — "Application inspiration".
 *
 * These are reference/application visuals, NOT claimed Perfect Stones
 * project photos. Wording across the gallery uses "Application inspiration".
 */
export type GalleryCategory =
  | "Kitchen"
  | "Staircase"
  | "Floor"
  | "Wall"
  | "Commercial"
  | "Showroom";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  /** Portrait images get taller cells in the masonry layout. */
  portrait?: boolean;
  /** Relative scale hint for the asymmetric grid. */
  span?: "tall" | "wide" | "normal";
}

export const galleryCategories: GalleryCategory[] = [
  "Kitchen",
  "Staircase",
  "Floor",
  "Wall",
  "Commercial",
  "Showroom",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/gallery/kitchen-01.jpg",
    alt: "Dark granite kitchen countertop with full-height stone backsplash",
    category: "Kitchen",
    title: "The working heart",
    caption:
      "Dark granite worktop with a full-height stone backsplash. Application inspiration.",
    span: "wide",
  },
  {
    id: "g2",
    src: "/images/gallery/staircase-01.jpg",
    alt: "Floating staircase with polished natural stone treads",
    category: "Staircase",
    title: "Steps in stone",
    caption:
      "Polished stone treads against a warm plaster wall. Application inspiration.",
    portrait: true,
    span: "tall",
  },
  {
    id: "g3",
    src: "/images/gallery/floor-01.jpg",
    alt: "Hotel lobby with highly polished granite flooring",
    category: "Floor",
    title: "Ground reflection",
    caption:
      "High-traffic lobby flooring in polished granite. Application inspiration.",
    span: "wide",
  },
  {
    id: "g4",
    src: "/images/gallery/wall-01.jpg",
    alt: "Living room with natural stone feature wall",
    category: "Wall",
    title: "A wall that anchors",
    caption:
      "Feature wall cladding in warm grey natural stone. Application inspiration.",
  },
  {
    id: "g5",
    src: "/images/gallery/kitchen-02.jpg",
    alt: "Bright kitchen island with white granite countertop",
    category: "Kitchen",
    title: "Light on the island",
    caption:
      "White granite island in a daylight kitchen. Application inspiration.",
  },
  {
    id: "g6",
    src: "/images/gallery/commercial-01.jpg",
    alt: "Commercial reception desk clad in polished dark granite",
    category: "Commercial",
    title: "First impressions",
    caption:
      "Reception cladding in polished dark granite. Application inspiration.",
    span: "wide",
  },
  {
    id: "g7",
    src: "/images/gallery/vanity-01.jpg",
    alt: "Bathroom vanity with polished stone countertop and brass fixtures",
    category: "Wall",
    title: "Quiet mornings",
    caption:
      "Vanity counter in polished natural stone. Application inspiration.",
    portrait: true,
    span: "tall",
  },
  {
    id: "g8",
    src: "/images/gallery/exterior-01.jpg",
    alt: "Modern house facade with natural stone cladding",
    category: "Commercial",
    title: "Beyond the interior",
    caption:
      "Exterior wall cladding in natural stone. Application inspiration.",
  },
  {
    id: "g9",
    src: "/images/showroom/showroom-01.jpg",
    alt: "Granite slabs displayed upright inside the Goldstone Granites showroom",
    category: "Showroom",
    title: "The showroom wall",
    caption:
      "Slabs displayed upright for full-view selection at Goldstone Granites.",
  },
  {
    id: "g10",
    src: "/images/showroom/yard-01.jpg",
    alt: "Rows of granite slabs standing on racks in the Goldstone Granites yard",
    category: "Showroom",
    title: "Rows of possibility",
    caption: "The slab yard — walk it, compare it, choose in person.",
    span: "wide",
  },
];
