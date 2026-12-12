import Image from "next/image";
import { products } from "@/data/products";
import { business } from "@/data/business";
import { Reveal } from "@/components/shared/reveal";
import { StoneLink } from "@/components/shared/stone-button";

const highlights = [
  {
    value: business.name,
    label: "Krishnagiri, Tamil Nadu",
  },
  {
    value: `${products.length}+`,
    label: "Granite & Stone Varieties",
  },
  {
    value: "18–20mm",
    label: "Factory-Cut Slab Thickness",
  },
  {
    value: "South India",
    label: "TN, KA, AP & Kerala Supply",
  },
];

/**
 * 01 — THE MATERIAL. Reference-inspired architectural showcase:
 * centered heading, raw granite boulder on the left, 4-point milestone
 * timeline and About Us CTA on the right.
 */
export function Intro() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-offwhite py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Centered header */}
        <Reveal className="mx-auto max-w-5xl text-center">
          <h2
            id="intro-heading"
            className="text-2xl md:text-5xl font-light tracking-tight text-charcoal/60"
          >
            Granite Manufacturer &amp; Wholesale Supplier From Krishnagiri
          </h2>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-8 bg-line sm:w-14" />
            <p className="eyebrow">01 — A Leading export qulity granites · {business.city}</p>
            <span aria-hidden className="h-px w-8 bg-line sm:w-14" />
          </div>
        </Reveal>

        {/* Two-column showcase card */}
        <Reveal delay={100}>
          <div className="mt-12 grid items-center gap-10 bg-ivory px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            {/* Left — Raw granite boulder */}
            <div className="flex justify-center hover:scale-110 transition-transform ease-in-out duration-400">
              <Image
                src="/images/about/granite-boulder.webp"
                alt={`Raw natural South Indian granite stone at ${business.legalName}, Krishnagiri`}
                width={571}
                height={466}
                quality={75}
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="h-auto w-full max-w-[400px] object-contain"
              />
            </div>

            {/* Right — 4-point timeline + About Us CTA */}
            <div className="flex flex-col items-center">
              <div className="relative w-full">
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-center sm:grid-cols-4 sm:gap-4">
                  {highlights.map((item) => (
                    <div key={item.label} className="flex flex-col items-center">
                      <p className="text-xl font-semibold tracking-tight text-charcoal/60 sm:text-2xl">
                        {item.value}
                      </p>
                      <p className="mt-1.5 max-w-[14ch] text-xs leading-snug text-stonegray sm:text-[13px]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Horizontal timeline rule + dots (desktop/tablet) */}
                <div
                  aria-hidden
                  className="relative mt-6 hidden items-center sm:grid sm:grid-cols-4"
                >
                  <span className="absolute inset-x-[12.5%] top-1/2 h-px -translate-y-1/2 bg-line" />
                  {highlights.map((item) => (
                    <span
                      key={item.label}
                      className="relative z-10 mx-auto h-2.5 w-2.5 rounded-full bg-stonegray/60"
                    />
                  ))}
                </div>
              </div>

              <StoneLink
                href="/#about"
                variant="outline"
                size="md"
                className="mt-8 rounded-2xl px-8"
              >
                About Us
              </StoneLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
