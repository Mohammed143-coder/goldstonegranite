import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/product-utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { StoneLink } from "@/components/shared/stone-button";

/**
 * 03 — SELECTED STONES. Server component with local card markup
 * (image on top, text block below, bronze line grows on hover).
 */
export function FeaturedStones() {
  const stones = getFeaturedProducts(8);

  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="03 — SELECTED"
            title="SELECTED STONES."
            description="A cross-section of the yard — popular granites across the palette, each chosen slab by slab."
          />
          <Reveal delay={120} className="shrink-0">
            <StoneLink href="/products" variant="ghost" withArrow>
              Explore All Stones
            </StoneLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4 ">
          {stones.map((stone, i) => (
            <Reveal key={stone.slug} as="li" delay={i * 60} className="list-none ">
              <Link
                href={`/products/${stone.slug}`}
                data-cursor-label="VIEW STONE"
                aria-label={`View ${stone.name} granite`}
                className="group block overflow-hidden rounded-3xl border border-line bg-offwhite transition-all duration-300 ease-in-out hover:scale-105 hover:border-bronze/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={stone.images[0]}
                    alt={`${stone.name} — ${stone.colour.toLowerCase()} granite slab texture`}
                    fill
                    quality={75}
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
                <div className="bg-offwhite p-4 transition-colors duration-300 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-charcoal">
                        {stone.name}
                      </h3>
                      <p className="mt-1 text-xs text-stonegray">
                        {stone.colour} • {stone.category}
                      </p>
                    </div>
                    <ArrowRight
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-bronze transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="mt-4 h-px w-0 bg-bronze transition-all duration-500 group-hover:w-8"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
