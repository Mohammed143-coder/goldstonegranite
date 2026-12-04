"use client";

import Image from "next/image";
import Link from "next/link";
import { colourSwatch } from "@/data/products";
import { filterByColour, getAvailableColours } from "@/lib/product-utils";
import { SectionHeading } from "@/components/shared/section-heading";

/**
 * 04 — FIND YOUR TONE. Full-width colour panels (stone-derived swatch
 * colours). Panels flex-grow on hover/focus; the first stone of that
 * tone fades in. Pure CSS interaction — resilient and cheap.
 */
const panels = getAvailableColours()
  .map((colour) => {
    const product = filterByColour(colour)[0];
    if (!product) return null;
    return { colour, hex: colourSwatch[colour] ?? "#1c1c1a", product };
  })
  .filter((p): p is NonNullable<typeof p> => p !== null);

export function ColourExplorer() {
  return (
    <section className="bg-ivory pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 — COLOUR"
          title={
            <>
              FIND YOUR{" "}
              <span className="serif-accent font-medium normal-case">tone.</span>
            </>
          }
          description="Every space has its own light. Explore stones by tone — then see them in the collection."
        />
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 px-5 sm:mt-14 sm:grid-cols-3 sm:gap-4 sm:px-8 lg:mt-16 lg:flex lg:h-[62vh] lg:gap-0 lg:px-0">
        {panels.map(({ colour, hex, product }) => (
          <li
            key={colour}
            className="group list-none last:col-span-2 sm:last:col-span-1 lg:flex-1 lg:transition-all lg:duration-500 lg:ease-out lg:hover:flex-[2.2] lg:focus-within:flex-[2.2]"
          >
            <Link
              href={`/products?colour=${colour}`}
              aria-label={`Explore ${colour.toLowerCase()} granite — starting with ${product.name}`}
              data-cursor-label="EXPLORE"
              className="relative block aspect-[4/3] overflow-hidden sm:aspect-[4/5] lg:aspect-auto lg:h-full lg:min-w-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bronze"
            >
              {/* Swatch base */}
              <span
                aria-hidden
                className="absolute inset-0"
                style={{ backgroundColor: hex }}
              />
              {/* Stone texture — visible on mobile, fades in on hover (desktop) */}
              <Image
                src={product.images[0]}
                alt={`${product.name} — ${colour.toLowerCase()} granite slab texture`}
                fill
                quality={75}
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 33vw, 50vw"
                className="scale-100 object-cover opacity-100 transition-all duration-700 ease-out lg:scale-105 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-within:scale-100 lg:group-focus-within:opacity-100"
              />
              {/* Legibility gradient — sits above both swatch and photo */}
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent"
              />
              {/* Label */}
              <span className="absolute inset-x-0 bottom-0 block p-3.5 sm:p-5">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-ivory/40"
                    style={{ backgroundColor: hex }}
                  />
                  {colour}
                </span>
                <span className="display-2 mt-1 block truncate text-sm text-ivory transition-all duration-500 sm:text-base lg:text-lg lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                  {product.name}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
