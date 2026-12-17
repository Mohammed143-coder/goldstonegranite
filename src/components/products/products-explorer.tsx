"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search, X } from "lucide-react";
import { StoneButton } from "@/components/shared/stone-button";
import { ProductCard } from "@/components/products/product-card";
import { colourSwatch, products, type Product } from "@/data/products";
import {
  MATERIAL_CATEGORIES,
  PRODUCT_RANGE,
  type MaterialCategory,
  type ProductRangeSlug,
} from "@/data/product-range";
import {
  applyFilters,
  availabilityLabels,
  getProductBySlug,
} from "@/lib/product-utils";
import { cn } from "@/lib/utils";

const MAX_COMPARE = 3;
const INITIAL_VISIBLE = 4;
const ALL_SWATCH = "linear-gradient(135deg, #1c1c1a 0%, #d8ccba 100%)";

interface ProductsExplorerProps {
  /** Colour family preselected from the URL (?colour=…). */
  initialColour?: string;
  colours: string[];
  applications: string[];
}

function chipClasses(active: boolean) {
  return cn(
    "inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl border px-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
    active
      ? "border-charcoal bg-charcoal text-ivory"
      : "border-line text-stonegray hover:border-charcoal hover:text-charcoal"
  );
}

/**
 * The Collection explorer — client-side search, colour / application filters,
 * a 3-stone comparison tray with a full-screen comparison table, and an
 * explicit empty state. No API calls: everything derives from local data.
 */
export function ProductsExplorer({
  initialColour,
  colours,
}: ProductsExplorerProps) {
  const searchParams = useSearchParams();
  const urlColour = searchParams.get("colour");
  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category");
  const urlRange = searchParams.get("range");
  const resolvedInitialColour = urlColour ?? initialColour;

  const validCategory: MaterialCategory | "all" = MATERIAL_CATEGORIES.some(
    (m) => m.slug === urlCategory
  )
    ? (urlCategory as MaterialCategory)
    : "all";
  const validRange: ProductRangeSlug | "all" = PRODUCT_RANGE.some(
    (r) => r.slug === urlRange
  )
    ? (urlRange as ProductRangeSlug)
    : "all";

  const [query, setQuery] = useState(urlQuery);
  const [colour, setColour] = useState(
    resolvedInitialColour && colours.includes(resolvedInitialColour)
      ? resolvedInitialColour
      : "All"
  );
  const [material, setMaterial] = useState<MaterialCategory | "all">(validCategory);
  const [range, setRange] = useState<ProductRangeSlug | "all">(validRange);
  const [application, setApplication] = useState("All");
  const [compare, setCompare] = useState<string[]>([]);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const searchKey = `${urlCategory ?? ""}|${urlRange ?? ""}|${urlQuery}|${urlColour ?? ""}`;
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    setMaterial(validCategory);
    setRange(validRange);
    if (urlQuery) setQuery(urlQuery);
    if (urlColour && colours.includes(urlColour)) setColour(urlColour);
  }

  useEffect(() => {
    if (!urlCategory && !urlRange) return;
    const t = setTimeout(() => {
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(t);
  }, [urlCategory, urlRange]);

  const filtered = useMemo(
    () => applyFilters({ query, colour, application, material, range }),
    [query, colour, application, material, range]
  );

  const usingFallback =
    filtered.length === 0 && range !== "all" && material !== "tiles";
  const fallbackStones = useMemo(() => {
    if (!usingFallback) return [];
    return applyFilters({ query, colour, application, material, range: "all" });
  }, [usingFallback, query, colour, application, material]);

  const displayStones = usingFallback ? fallbackStones : filtered;

  useEffect(() => {
    if (showAll) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShowAll(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowAll(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [showAll]);

  const selected = useMemo(
    () =>
      compare
        .map((slug) => getProductBySlug(slug))
        .filter((p): p is Product => Boolean(p)),
    [compare]
  );

  const hasActiveFilters =
    query.trim() !== "" ||
    colour !== "All" ||
    application !== "All" ||
    material !== "all" ||
    range !== "all";

  const activeMaterialLabel =
    MATERIAL_CATEGORIES.find((m) => m.slug === material)?.label ?? "All";
  const activeRangeLabel =
    PRODUCT_RANGE.find((r) => r.slug === range)?.title ?? "";
  const activeHeading =
    material === "all" && !activeRangeLabel
      ? "All Collection"
      : [material !== "all" ? activeMaterialLabel : "", activeRangeLabel]
          .filter(Boolean)
          .join(" · ");

  function toggleCompare(slug: string) {
    setCompare((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, slug];
    });
  }

  function clearFilters() {
    setQuery("");
    setColour("All");
    setMaterial("all");
    setRange("all");
    setApplication("All");
  }

  /* Comparison overlay: Escape closes, close button focused, scroll locked. */
  useEffect(() => {
    if (!overlayOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOverlayOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [overlayOpen]);

  return (
    <section aria-label="Stone collection explorer" className="relative">
      {/* ── Sticky toolbar ─────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 border-b border-line bg-offwhite/95 py-4 backdrop-blur">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-around">
            {/* Search */}
            {/* <div className="relative w-full max-w-sm">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stonegray"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stones…"
                aria-label="Search stones"
                className="h-11 w-full border border-input bg-white pl-9 pr-3 text-sm text-charcoal outline-none transition-colors placeholder:text-stonegray/70 focus:border-bronze rounded-2xl"
              />
            </div> */}

            {/* Colour chips */}
            {/* <div
              role="group"
              aria-label="Filter by colour"
              className="flex gap-2 overflow-x-auto scrollbar-none"
            >
              <button
                type="button"
                onClick={() => setColour("All")}
                aria-pressed={colour === "All"}
                className={chipClasses(colour === "All")}
              >
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-line"
                  style={{ background: ALL_SWATCH }}
                />
                All
              </button>
              {colours.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColour(c)}
                  aria-pressed={colour === c}
                  className={chipClasses(colour === c)}
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-line"
                    style={{ backgroundColor: colourSwatch[c] }}
                  />
                  {c}
                </button>
              ))}
            </div> */}

            {/* Application filter */}
            {/* <div className="relative shrink-0">
              <select
                value={application}
                onChange={(e) => setApplication(e.target.value)}
                aria-label="Filter by application"
                className="h-11 w-full appearance-none border border-input bg-white pl-3 pr-9 text-sm text-charcoal outline-none transition-colors focus:border-bronze lg:w-[220px]"
              >
                <option value="All">All applications</option>
                {applications.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stonegray"
              />
            </div> */}
          </div>

          {/* Material + Product Range Format filters */}
          {/* <div className="mt-3 flex flex-col gap-2.5 border-t border-line/70 pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter by primary material"
              className="flex gap-2 overflow-x-auto scrollbar-none"
            >
              <button
                type="button"
                onClick={() => setMaterial("all")}
                aria-pressed={material === "all"}
                className={chipClasses(material === "all")}
              >
                All Materials
              </button>
              {MATERIAL_CATEGORIES.map((m) => (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => setMaterial(m.slug)}
                  aria-pressed={material === m.slug}
                  className={chipClasses(material === m.slug)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Filter by product range format"
              className="flex gap-2 overflow-x-auto scrollbar-none"
            >
              <button
                type="button"
                onClick={() => setRange("all")}
                aria-pressed={range === "all"}
                className={chipClasses(range === "all")}
              >
                All Formats
              </button>
              {PRODUCT_RANGE.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => setRange(r.slug)}
                  aria-pressed={range === r.slug}
                  className={chipClasses(range === r.slug)}
                >
                  {r.title}
                </button>
              ))}
            </div>
          </div> */}
        </div>
      </div>

      {/* ── Grid ───────────────────────────────────────────────────── */}
      <div
        id="collection-grid"
        ref={gridRef}
        className="mx-auto max-w-[1440px] scroll-mt-36 px-5 pb-24 pt-10 sm:px-8 sm:pt-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="display-2 text-2xl text-charcoal sm:text-3xl">
              {activeHeading}
            </h2>
            <p
              aria-live="polite"
              className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-stonegray"
            >
              Showing {displayStones.length} of {products.length} stones
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-stonegray transition-colors hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Reset / View All
              <X aria-hidden className="h-3 w-3" />
            </button>
          )}
        </div>

        {usingFallback && fallbackStones.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-offwhite px-5 py-4">
            <p className="text-sm text-charcoal">
              <strong>{activeRangeLabel}</strong> in {activeMaterialLabel} is
              available to order across our Krishnagiri slab lots. Showing
              matching {activeMaterialLabel} varieties below.
            </p>
            <Link
              href={`/contact/?product=${encodeURIComponent(
                `${activeMaterialLabel} ${activeRangeLabel}`.trim()
              )}`}
              className="inline-flex h-9 items-center rounded-xl bg-charcoal px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-bronze"
            >
              Enquire for {activeRangeLabel}
            </Link>
          </div>
        )}

        {displayStones.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {(showAll || hasActiveFilters
                ? displayStones
                : displayStones.slice(0, INITIAL_VISIBLE)
              ).map((product) => (
                <div
                  key={product.slug}
                  className="animate-in fade-in slide-in-from-bottom-2 duration-500"
                >
                  <ProductCard
                    product={product}
                    onCompare={toggleCompare}
                    comparing={compare.includes(product.slug)}
                  />
                </div>
              ))}
            </div>
            {!showAll && !hasActiveFilters && displayStones.length > INITIAL_VISIBLE && (
              <div ref={sentinelRef} aria-hidden className="h-4 w-full" />
            )}
          </>
        ) : material === "tiles" ? (
          <div className="mx-auto max-w-xl py-20 text-center">
            <p className="eyebrow">Coming Soon — Catalogue Update</p>
            <p className="display-2 mt-4 text-3xl text-charcoal sm:text-5xl">
              TILES COLLECTION COMING SOON.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stonegray sm:text-base">
              No tile products are currently listed here — our tile catalogue is
              being updated. You can still enquire for custom-cut granite tiles
              from our Krishnagiri showroom or browse our Granite &amp; Marble
              collection.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <StoneButton variant="outline" onClick={clearFilters}>
                Browse Granite &amp; Marble
              </StoneButton>
              <Link
                href="/contact/?product=Granite%20Tiles"
                className="inline-flex h-11 items-center rounded-2xl bg-charcoal px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-bronze"
              >
                Enquire for Tiles
              </Link>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="display-2 text-4xl text-charcoal sm:text-5xl">
              NO STONES MATCH.
            </p>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-stonegray sm:text-base">
              Available to order across our Krishnagiri slab lots — try
              resetting filters or send us an enquiry.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <StoneButton variant="outline" onClick={clearFilters}>
                Reset / View All
              </StoneButton>
              <Link
                href="/contact/"
                className="inline-flex h-11 items-center rounded-2xl bg-charcoal px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-bronze"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ── Comparison tray ────────────────────────────────────────── */}
      {selected.length > 0 && !overlayOpen && (
        <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-[80] flex justify-center px-4 print:hidden md:bottom-6">
          <div className="w-full max-w-3xl border border-line-dark bg-charcoal px-4 py-3 text-ivory shadow-[0_24px_60px_rgba(28,28,26,0.35)] animate-in fade-in slide-in-from-bottom-4 duration-400 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="eyebrow-light shrink-0">Compare</p>
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                {selected.map((p) => (
                  <span
                    key={p.slug}
                    className="inline-flex items-center gap-2 border border-line-dark px-2.5 py-1.5 text-xs text-ivory/85"
                  >
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-ivory/25"
                      style={{ backgroundColor: colourSwatch[p.colour] }}
                    />
                    {p.name}
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.slug)}
                      aria-label={`Remove ${p.name} from comparison`}
                      className="p-0.5 text-ivory/50 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    >
                      <X aria-hidden className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {selected.length < 2 && (
                  <span className="hidden text-[11px] text-ivory/50 sm:inline">
                    Select up to {MAX_COMPARE}
                  </span>
                )}
                <StoneButton
                  variant="bronze"
                  size="sm"
                  disabled={selected.length < 2}
                  onClick={() => setOverlayOpen(true)}
                >
                  Compare ({selected.length})
                </StoneButton>
                <button
                  type="button"
                  onClick={() => setCompare([])}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/50 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Comparison overlay ─────────────────────────────────────── */}
      {overlayOpen && selected.length >= 2 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compare stones"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm print:hidden"
        >
          <button
            type="button"
            aria-label="Close comparison"
            tabIndex={-1}
            onClick={() => setOverlayOpen(false)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto bg-offwhite shadow-2xl animate-in fade-in zoom-in-95 duration-300 scroll-area">
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-line bg-offwhite px-5 py-4 sm:px-6">
              <div>
                <p className="eyebrow">Side by side</p>
                <h2 className="display-2 mt-1 text-xl text-charcoal sm:text-2xl">
                  STONE COMPARISON
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOverlayOpen(false)}
                aria-label="Close comparison"
                className="rounded-full p-2 text-stonegray transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-x-auto px-2 pb-4 sm:px-4">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-32 border-b border-line px-4 py-4 align-bottom"
                    >
                      <span className="eyebrow">Stone</span>
                    </th>
                    {selected.map((p) => (
                      <th
                        key={p.slug}
                        scope="col"
                        className="border-b border-line px-4 py-4 align-bottom"
                      >
                        <span className="text-sm font-bold uppercase tracking-[0.14em] text-charcoal">
                          {p.name}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Image</span>
                    </th>
                    {selected.map((p) => (
                      <td key={p.slug} className="px-4 py-4 align-top">
                        <div className="relative aspect-[4/5] w-20 overflow-hidden border border-line bg-sand">
                          <Image
                            src={p.images[0]}
                            alt={`${p.name} ${p.category.toLowerCase()} texture`}
                            fill
                            sizes="80px"
                            quality={60}
                            className="object-cover"
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Colour</span>
                    </th>
                    {selected.map((p) => (
                      <td
                        key={p.slug}
                        className="px-4 py-4 align-top text-sm text-charcoal"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden
                            className="h-2.5 w-2.5 shrink-0 rounded-full border border-line"
                            style={{ backgroundColor: colourSwatch[p.colour] }}
                          />
                          {p.colour}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Category</span>
                    </th>
                    {selected.map((p) => (
                      <td
                        key={p.slug}
                        className="px-4 py-4 align-top text-sm text-stonegray"
                      >
                        {p.category}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Finish</span>
                    </th>
                    {selected.map((p) => (
                      <td
                        key={p.slug}
                        className="px-4 py-4 align-top text-sm text-stonegray"
                      >
                        {p.finish?.trim() || "—"}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Applications</span>
                    </th>
                    {selected.map((p) => (
                      <td
                        key={p.slug}
                        className="px-4 py-4 align-top text-sm text-stonegray"
                      >
                        {p.applications?.length
                          ? p.applications.join(", ")
                          : "—"}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">Availability</span>
                    </th>
                    {selected.map((p) => (
                      <td
                        key={p.slug}
                        className="px-4 py-4 align-top text-sm text-charcoal"
                      >
                        {availabilityLabels[p.availability ?? "enquire"]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-4 align-top">
                      <span className="eyebrow">View</span>
                    </th>
                    {selected.map((p) => (
                      <td key={p.slug} className="px-4 py-4 align-top">
                        <Link
                          href={`/products/${p.slug}`}
                          className="link-underline inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                        >
                          View stone →
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
