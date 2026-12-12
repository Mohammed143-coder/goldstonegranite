import { products, colourOrder, type Product } from "@/data/products";
import type { MaterialCategory, ProductRangeSlug } from "@/data/product-range";

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** SEO-safe stone name including category without duplicating words (e.g. "Indian Green Marble"). */
export function productDisplayName(
  product: Pick<Product, "name" | "category">
): string {
  return product.name.toLowerCase().includes(product.category.toLowerCase())
    ? product.name
    : `${product.name} ${product.category}`;
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = products.filter((p) => p.featured);
  const rest = products.filter((p) => !p.featured && p.popular);
  return [...featured, ...rest].slice(0, limit);
}

export function getHorizontalCollection(): Product[] {
  const picks = products.filter((p) => p.popular || p.featured);
  const rest = products.filter((p) => !picks.includes(p));
  return [...picks, ...rest];
}

/** Colour categories that actually have products, in canonical order. */
export function getAvailableColours(): string[] {
  const set = new Set(products.map((p) => p.colour));
  return colourOrder.filter((c) => set.has(c));
}

export function getAvailableFinishes(): string[] {
  return Array.from(
    new Set(
      products
        .map((p) => p.finish)
        .filter((f): f is string => Boolean(f && f.trim()))
    )
  );
}

export function getAvailableApplications(): string[] {
  return Array.from(
    new Set(
      products.flatMap((p) => p.applications ?? []).filter(Boolean)
    )
  ).sort();
}

export function searchProducts(query: string, list: Product[] = products): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter((p) =>
    [p.name, p.colour, p.category, p.finish ?? "", ...(p.applications ?? []), p.slug]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}

export function filterByColour(colour: string, list: Product[] = products): Product[] {
  if (!colour || colour === "All") return list;
  return list.filter((p) => p.colour.toLowerCase() === colour.toLowerCase());
}

export interface FilterState {
  query: string;
  colour: string;
  application: string;
  material?: MaterialCategory | "all";
  range?: ProductRangeSlug | "all";
}

export function filterByMaterial(
  material: MaterialCategory | "all" | undefined,
  list: Product[] = products
): Product[] {
  if (!material || material === "all") return list;
  return list.filter((p) => p.material === material);
}

export function applyFilters(state: FilterState): Product[] {
  let list = products;
  list = filterByMaterial(state.material, list);
  if (state.range && state.range !== "all") {
    list = list.filter((p) => p.formats.includes(state.range as ProductRangeSlug));
  }
  list = filterByColour(state.colour, list);
  if (state.application && state.application !== "All") {
    list = list.filter((p) =>
      (p.applications ?? []).some(
        (a) => a.toLowerCase() === state.application.toLowerCase()
      )
    );
  }
  list = searchProducts(state.query, list);
  return list;
}

/**
 * Deterministic related-stone matching (no AI): scores same colour,
 * same category, shared applications and shared finish.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const scored = products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      let score = 0;
      if (p.colour === product.colour) score += 4;
      if (p.category === product.category) score += 2;
      const sharedApps = (p.applications ?? []).filter((a) =>
        (product.applications ?? []).includes(a)
      );
      score += sharedApps.length;
      if (p.finish && p.finish === product.finish) score += 1;
      if (p.popular) score += 0.5;
      return { product: p, score };
    })
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name));
  return scored.slice(0, limit).map((s) => s.product);
}

export interface SpecTableRow {
  label: string;
  value: string;
}

const MATERIAL_SPEC_DEFAULTS: Record<
  MaterialCategory,
  {
    roughBlock: string;
    gangsawSlabs: string;
    cutterSlab: string;
    tiles: string;
    countertops: string;
    others: string;
    finishes: string;
  }
> = {
  granite: {
    roughBlock:"Enquire for Custom Dimensions",
      // "Gangsaw: 280–330 × 160–220 × 100–150 cm · Cutter: 180–300 × 60–100 × 60–100 cm",
    gangsawSlabs:
      // "260–330 × 160–200 cm in 2 cm (20 mm), 3 cm (30 mm), and custom thickness",
      "Cut-to-Size (CTS) Slabs: Custom Dimensions Available",
    cutterSlab: "Custom Dimensions Available",
    // "180–300 × 60–90 cm in 16 mm, 18 mm, 20 mm, and 30 mm",
    tiles:"Calibrated & custom Dimensions",
      // "30×30, 30×60, 40×40, 60×40, 60×60, 60×90, 60×120 cm (10–20 mm calibrated & custom)",
    countertops:
      "Custom cut-to-size kitchen countertops, islands & vanity tops",
    others:
      "Window sills, thresholds, monuments, steps & treads, flagstones & custom articles",
    finishes:
      "Polished, honed, leathered, bush hammered, lapotra, flamed, shotblasted",
  },
  marble: {
    roughBlock:
      "Quarry-dressed blocks (custom lot dimensions subject to natural vein yield)",
    gangsawSlabs: "Enquire for Custom",
    // "240–320 × 140–190 cm in 16 mm, 18 mm, and 20 mm",
    cutterSlab: "Enquire for Custom",
    // "180–270 × 60–120 cm in 16 mm, 18 mm, and 20 mm",
    tiles:"Enquire for Custom",
      // "30×30, 30×60, 60×60, 60×120 cm (15–18 mm calibrated & custom cut-to-size)",
    countertops: "Bathroom vanity tops, tabletops & low-acid interior counters",
    others:
      "Wall cladding, staircase treads & risers, borders, inlays & custom mouldings",
    finishes: "Mirror polished, honed, brushed/leathered, tumbled & antique finish",
  },
  tiles: {
    roughBlock: "Processed from selected granite & marble quarry blocks",
    gangsawSlabs:
      "Available on order in matching parent slab lots (20 mm / 30 mm)",
    cutterSlab: "Available on order for matching skirting, borders & steps",
    tiles:
      "30×30, 30×60, 40×40, 60×40, 60×60, 60×90, 60×120 cm (10 mm, 12 mm, 15 mm, 18 mm)",
    countertops: "Coordinated backsplash & counter border strips available",
    others:
      "Skirting, stair treads & risers, anti-skid outdoor paving & wall cladding tiles",
    finishes:
      "Polished, honed, flamed (anti-skid), bush hammered & leather finish",
  },
};

export function getProductSpecifications(product: Product): SpecTableRow[] {
  const defaults = MATERIAL_SPEC_DEFAULTS[product.material];
  const s = product.specifications ?? {};
  const baseFinish = product.finish?.trim();
  const finishes =
    s.finishes ??
    (baseFinish && !defaults.finishes.toLowerCase().includes(baseFinish.toLowerCase())
      ? `${baseFinish}, ${defaults.finishes}`
      : defaults.finishes);

  return [
    { label: "Rough Block", value: s.roughBlock ?? defaults.roughBlock },
    { label: "Gangsaw Slabs", value: s.gangsawSlabs ?? defaults.gangsawSlabs },
    { label: "Cutter Slab", value: s.cutterSlab ?? defaults.cutterSlab },
    // { label: "Tiles", value: s.tiles ?? defaults.tiles },
    { label: "Countertops", value: s.countertops ?? defaults.countertops },
    { label: "Others", value: s.others ?? defaults.others },
    { label: "Finishes", value: finishes },
  ];
}

/** Deterministic shortlist for the "Find your stone" discovery tool. */
export function findYourStone(preferences: {
  application?: string;
  colour?: string;
  style?: string;
}): Product[] {
  const scored = products.map((p) => {
    let score = 0;
    if (
      preferences.application &&
      (p.applications ?? []).some(
        (a) => a.toLowerCase() === preferences.application?.toLowerCase()
      )
    )
      score += 3;
    if (preferences.colour && p.colour === preferences.colour) score += 3;
    if (preferences.style === "Even & quiet" && /uniform|even|fine|consistent|gentle|soft/i.test(p.description))
      score += 1;
    if (preferences.style === "Movement & drama" && /waves|swirl|flow|dramatic|sweeping|movement/i.test(p.description))
      score += 1;
    if (preferences.style === "Sparkle & depth" && /sparkl|fleck|shimmer|metallic|glamour|deep/i.test(p.description))
      score += 1;
    if (p.popular || p.featured) score += 0.4;
    return { product: p, score };
  });
  const sorted = scored.sort((a, b) => b.score - a.score);
  const top = sorted.slice(0, 3);
  // If no real match (all zero), fall back to popular picks.
  if (top.every((t) => t.score <= 0.4)) {
    return products.filter((p) => p.featured).slice(0, 3);
  }
  return top.map((t) => t.product);
}

export const availabilityLabels: Record<string, string> = {
  available: "Available",
  limited: "Limited",
  enquire: "Enquire",
};
