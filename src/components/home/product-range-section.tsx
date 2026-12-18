import Image from "next/image";
import Link from "next/link";
import { business, siteUrl } from "@/data/business";
import { PRODUCT_RANGE } from "@/data/product-range";
import { SectionHeading } from "@/components/shared/section-heading";

const PRODUCT_RANGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${business.legalName} Granite Product Range — Krishnagiri`,
  itemListElement: PRODUCT_RANGE.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.title,
    url: `${siteUrl}${item.href}`,
    image: `${siteUrl}${item.image}`,
  })),
};

/**
 * 02 — OUR PRODUCT RANGE. Lightweight Server Component showcasing
 * 8 factory-direct granite formats with zero scroll-listener JS overhead.
 */
export function ProductRangeSection() {
  return (
    <section
      id="product-range"
      aria-labelledby="product-range-heading"
      className="bg-offwhite py-24 sm:py-32 "
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRODUCT_RANGE_JSON_LD),
        }}
      />

      <div className="mx-auto max-w-[100vw] px-5 sm:px-8 ">
        <SectionHeading
          align="center"
          // eyebrow="02 — OUR PRODUCT RANGE"
          title={
            <span id="product-range-heading">
              OUR PRODUCT{" "}
              <span className="serif-accent font-medium normal-case">
                range.
              </span>
            </span>
          }
          description="Factory-direct granite formats supplied from our Jagadevipalayam, Bargur showroom in Krishnagiri for homes, architects, and builders across South India."
        />

        <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 ">
          {PRODUCT_RANGE.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-[#F7F6F3] transition-colors duration-300 hover:border-bronze/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
            >
              {/* Card header above image — no overlap */}
              <div className="flex flex-col items-center px-6 pb-4 pt-7 text-center">
                <h3 className="text-base md:text-4xl font-medium tracking-tight text-charcoal/60 sm:text-xl">
                  {item.title}
                </h3>
                <span className="mt-5 py-4 px-3 inline-flex items-center rounded border border-charcoal bg-white/95  text-xs md:text-base font-medium tracking-wide text-charcoal/60 transition-colors group-hover:border-bronze group-hover:text-bronze">
                  Explore more
                </span>
              </div>

              {/* Stone visual */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  sizes="(min-width: 768px) 480px, 95vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F7F6F3] to-transparent"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
