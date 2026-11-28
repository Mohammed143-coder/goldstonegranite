import { products, colourOrder, type Product } from "@/data/products";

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
}

export function applyFilters(state: FilterState): Product[] {
  let list = products;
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
