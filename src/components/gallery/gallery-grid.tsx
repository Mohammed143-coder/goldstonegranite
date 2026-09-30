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
 * Masonry application-inspiration grid with category filters and the shared
 * Lightbox. CSS columns keep the layout simple and responsive; portrait
 * items get taller cells to create editorial rhythm.
 */
export function GalleryGrid({ items, categories }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({
    open: false,
    index: 0,
  });

  const filtered = useMemo(
    () => (filter === "ALL" ? items : items.filter((i) => i.category === filter)),
    [filter, items]
  );

  const images = useMemo(
    () =>
      filtered.map((item) => ({
        src: item.src,
        alt: item.alt,
        caption: item.caption,
      })),
    [filtered]
  );

  const filters: Filter[] = ["ALL", ...categories];

  return (
    <section aria-label="Gallery" className="bg-ivory px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        {/* Category filters */}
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
                "flex min-h-[44px] cursor-pointer items-center border px-5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
                filter === cat
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-line bg-transparent text-stonegray hover:border-charcoal hover:text-charcoal"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        {filtered.length > 0 ? (
          <div
            key={filter}
            className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3"
          >
            {filtered.map((item, index) => (
              <Reveal
                key={`${filter}-${item.id}`}
                delay={(index % 6) * 70}
                y={20}
                className="mb-6 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightbox({ open: true, index })}
                  data-cursor-label="EXPLORE"
                  aria-label={`View ${item.title}`}
                  className="group relative block w-full cursor-pointer overflow-hidden border border-line bg-offwhite text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                >
                  <div
                    className={cn(
                      "relative",
                      item.portrait ? "aspect-[3/4]" : "aspect-[4/3]"
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={78}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="eyebrow-light absolute left-4 top-4 z-10 bg-charcoal/55 px-2.5 py-1.5 text-[10px]">
                      {item.category}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent px-5 pb-5 pt-16">
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-ivory">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ivory/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-stonegray">
            No images in this category yet.
          </p>
        )}
      </div>

      {lightbox.open && (
        <Lightbox
          images={images}
          initialIndex={lightbox.index}
          label="Gallery — application inspiration"
          onClose={() => setLightbox((s) => ({ ...s, open: false }))}
        />
      )}
    </section>
  );
}
