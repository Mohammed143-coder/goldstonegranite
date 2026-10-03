"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { GalleryCategory, GalleryItem } from "@/data/gallery";
import { Lightbox } from "@/components/shared/lightbox";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

type Filter = "ALL" | GalleryCategory;

interface GalleryGridProps {
  items: GalleryItem[];
  categories: GalleryCategory[];
}

/**
 * Editorial masonry gallery with:
 * - Responsive CSS columns
 * - Category filtering
 * - Smooth hover interactions
 * - Shared Lightbox
 * - Reduced-motion support
 */
export function GalleryGrid({
  items,
  categories,
}: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>("ALL");

  const [lightbox, setLightbox] = useState<{
    open: boolean;
    index: number;
  }>({
    open: false,
    index: 0,
  });

  /*
   * Filter gallery items.
   */
  const filtered = useMemo(
    () =>
      filter === "ALL"
        ? items
        : items.filter((item) => item.category === filter),
    [filter, items]
  );

  /*
   * Images passed to the Lightbox.
   */
  const images = useMemo(
    () =>
      filtered.map((item) => ({
        src: item.src,
        alt: item.alt,
        caption: item.caption,
      })),
    [filtered]
  );

  /*
   * Available filters.
   */
  const filters: Filter[] = ["ALL", ...categories];

  return (
    <section
      aria-label="Gallery"
      className="bg-ivory px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* =========================================================
            CATEGORY FILTERS
        ========================================================= */}
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="flex flex-wrap gap-2.5"
        >
          {filters.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={cn(
                // Base
                "flex min-h-[44px] cursor-pointer items-center",

                // Border
                "border px-5",

                // Typography
                "text-[11px] font-semibold uppercase tracking-[0.18em]",

                // Transition
                "transition-all duration-300 ease-out",

                // Accessibility
                "focus-visible:outline-2",
                "focus-visible:outline-offset-2",
                "focus-visible:outline-bronze",

                // Active / inactive states
                filter === cat
                  ? "border-charcoal bg-charcoal text-ivory"
                  : [
                      "border-line bg-transparent text-stonegray",
                      "hover:border-charcoal",
                      "hover:text-charcoal",
                    ].join(" ")
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* =========================================================
            MASONRY GALLERY
        ========================================================= */}
        {filtered.length > 0 ? (
          <div
            key={filter}
            className={cn(
              "mt-10",

              // Masonry columns
              "columns-1",
              "gap-5",
              "sm:columns-2",
              "sm:gap-6",
              "lg:columns-3"
            )}
          >
            {filtered.map((item, index) => (
              <Reveal
                key={`${filter}-${item.id}`}
                delay={(index % 6) * 70}
                y={20}
                className="mb-5 break-inside-avoid sm:mb-6"
              >
                {/* =====================================================
                    GALLERY CARD
                ===================================================== */}
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      open: true,
                      index,
                    })
                  }
                  data-cursor-label="EXPLORE"
                  aria-label={`View ${item.title}`}
                  className={cn(
                    // Positioning
                    "group relative block w-full",

                    // Interaction
                    "cursor-pointer",

                    // Shape
                    "overflow-hidden rounded-2xl",

                    // Border / background
                    "border border-line bg-offwhite",

                    // Text
                    "text-left",

                    // Elevation
                    "transition-all duration-500 ease-out",

                    // Hover
                    "hover:-translate-y-1",
                    "hover:border-charcoal/40",
                    "hover:shadow-xl",

                    // Keyboard accessibility
                    "focus-visible:outline-2",
                    "focus-visible:outline-offset-4",
                    "focus-visible:outline-bronze",

                    // Reduced motion
                    "motion-reduce:transition-none",
                    "motion-reduce:hover:translate-y-0"
                  )}
                >
                  {/* ===================================================
                      IMAGE CONTAINER

                      No forced aspect ratio.
                      The image keeps its natural proportions so the
                      columns behave like a true editorial masonry.
                  =================================================== */}
                  <div className="relative overflow-hidden">

                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1200}
                      height={1600}
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        33vw
                      "
                      quality={78}
                      className={cn(
                        // Image
                        "block h-auto w-full object-cover",

                        // Cinematic zoom
                        "transition-transform duration-1000",

                        // Smooth luxury easing
                        "ease-[cubic-bezier(0.22,1,0.36,1)]",

                        // Hover zoom
                        "group-hover:scale-[1.045]",

                        // Keyboard interaction
                        "group-focus-visible:scale-[1.045]",

                        // Reduced motion
                        "motion-reduce:transform-none",
                        "motion-reduce:transition-none"
                      )}
                    />

                    {/* =================================================
                        CINEMATIC OVERLAY
                    ================================================= */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0",

                        // Gradient
                        "bg-gradient-to-t",
                        "from-charcoal/90",
                        "via-charcoal/15",
                        "to-transparent",

                        // Initial state
                        "opacity-70",

                        // Transition
                        "transition-opacity duration-700",

                        // Hover
                        "group-hover:opacity-100",
                        "group-focus-visible:opacity-100",

                        // Reduced motion
                        "motion-reduce:transition-none"
                      )}
                    />

                    {/* =================================================
                        CATEGORY BADGE
                    ================================================= */}
                    <span
                      className={cn(
                        "eyebrow-light",

                        // Position
                        "absolute left-4 top-4 z-10",

                        // Badge
                        "bg-charcoal/55",
                        "px-2.5 py-1.5",

                        // Small glass effect
                        "backdrop-blur-sm",

                        // Transition
                        "transition-all duration-500",

                        // Hover
                        "group-hover:bg-charcoal/80",
                        "group-focus-visible:bg-charcoal/80",

                        // Reduced motion
                        "motion-reduce:transition-none"
                      )}
                    >
                      {item.category}
                    </span>

                    {/* =================================================
                        BOTTOM CONTENT
                    ================================================= */}
                    <div
                      className={cn(
                        "absolute inset-x-0 bottom-0 z-10",

                        // Spacing
                        "p-5",

                        // Pointer behavior
                        "pointer-events-none"
                      )}
                    >
                      {/* Title */}
                      <p
                        className={cn(
                          "text-sm font-bold",
                          "uppercase tracking-[0.14em]",
                          "text-ivory",

                          // Initial movement
                          "translate-y-1",

                          // Transition
                          "transition-transform duration-500",

                          // Hover
                          "group-hover:translate-y-0",
                          "group-focus-visible:translate-y-0",

                          // Reduced motion
                          "motion-reduce:transform-none"
                        )}
                      >
                        {item.title}
                      </p>

                      {/* Caption */}
                      <p
                        className={cn(
                          "mt-2 max-w-[90%]",
                          "line-clamp-2",

                          "text-xs leading-relaxed",
                          "text-ivory/75",

                          // Initial state
                          "translate-y-2 opacity-0",

                          // Transition
                          "transition-all duration-500",

                          // Hover / focus
                          "group-hover:translate-y-0",
                          "group-hover:opacity-100",
                          "group-focus-visible:translate-y-0",
                          "group-focus-visible:opacity-100",

                          // Reduced motion
                          "motion-reduce:translate-y-0",
                          "motion-reduce:transition-none"
                        )}
                      >
                        {item.caption}
                      </p>

                      {/* =================================================
                          EXPLORE ARROW
                      ================================================= */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          // Position
                          "absolute bottom-5 right-5",

                          // Shape
                          "flex h-9 w-9 items-center justify-center",

                          // Border
                          "border border-ivory/40",

                          // Color
                          "text-ivory",

                          // Initial state
                          "translate-x-2 opacity-0",

                          // Transition
                          "transition-all duration-500",

                          // Hover / focus
                          "group-hover:translate-x-0",
                          "group-hover:opacity-100",
                          "group-focus-visible:translate-x-0",
                          "group-focus-visible:opacity-100",

                          // Reduced motion
                          "motion-reduce:translate-x-0",
                          "motion-reduce:transition-none"
                        )}
                      >
                        <span className="text-lg leading-none">
                          ↗
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          /* ===========================================================
             EMPTY STATE
          =========================================================== */
          <p className="py-20 text-center text-sm text-stonegray">
            No images in this category yet.
          </p>
        )}
      </div>

      {/* =============================================================
          LIGHTBOX
      ============================================================= */}
      {lightbox.open && (
        <Lightbox
          images={images}
          initialIndex={lightbox.index}
          label="Gallery — application inspiration"
          onClose={() =>
            setLightbox((state) => ({
              ...state,
              open: false,
            }))
          }
        />
      )}
    </section>
  );
}