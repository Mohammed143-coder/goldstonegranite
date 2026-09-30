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

      <ul className="mt-14 grid grid-cols-2 lg:mt-16 lg:flex lg:h-[62vh]">
        {panels.map(({ colour, hex, product }) => (
          <li
            key={colour}
            className="group list-none lg:flex-1 lg:transition-all lg:duration-500 lg:ease-out lg:hover:flex-[2.2] lg:focus-within:flex-[2.2]"
          >
            <Link
              href={`/products?colour=${colour}`}
              aria-label={`Explore ${colour.toLowerCase()} granite — starting with ${product.name}`}
              data-cursor-label="EXPLORE"
              className="relative block h-44 overflow-hidden sm:h-56 lg:h-full lg:min-w-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bronze"
            >
              {/* Swatch base */}
              <span
                aria-hidden
                className="absolute inset-0"
                style={{ backgroundColor: hex }}
              />
              {/* Legibility gradient */}
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/10 to-charcoal/15"
              />
              {/* Stone texture — fades in on hover (desktop) */}
              <Image
                src={product.images[0]}
                alt={`${product.name} — ${colour.toLowerCase()} granite slab texture`}
                fill
                quality={75}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="scale-100 object-cover opacity-100 transition-all duration-700 ease-out lg:scale-105 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-within:scale-100 lg:group-focus-within:opacity-100"
              />
              {/* Label */}
              <span className="absolute inset-x-0 bottom-0 block p-4 sm:p-5">
                <span className="eyebrow-light block">{colour}</span>
                <span className="display-2 mt-1 block text-base text-ivory transition-all duration-500 sm:text-lg lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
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
