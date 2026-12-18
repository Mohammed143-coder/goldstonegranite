import Image from "next/image";
import { business } from "@/data/business";
import { Reveal } from "@/components/shared/reveal";
import { StoneLink } from "@/components/shared/stone-button";

const highlights = [
  {
    value: "GoldStone",
    sub: "Granites",
    label: "Est. 2001",
  },
  {
    value: "25+",
    label: "Years in Granite Industry",
  },
  {
    value: "20+",
    label: "Overall States Served",
  },
  {
    value: "750+",
    label: "Customers WorldWide",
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
      className="bg-offwhite py-16 sm:pb-24 sm:pt-12 lg:pt-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Centered header */}
        <Reveal className="mx-auto max-w-6xl text-center">
          <h2
            id="intro-heading"
            className="text-2xl md:text-4xl font-light tracking-tight text-charcoal/60"
          >
            Granite Manufacturer &amp; Wholesale Supplier From Krishnagiri
          </h2>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-8 bg-charcoal/20 sm:w-14" />
            <p className="text-sm text-charcoal/70 sm:text-lg ">A Leading ISO Certified Granites & Marbles · {business.city}</p>
            <span aria-hidden className="h-px w-8 bg-charcoal/20 sm:w-14" />
          </div>
        </Reveal>

        {/* Two-column showcase card */}
        <Reveal delay={100}>
          <div className="mt-12 grid items-center gap-10 bg-ivory/60 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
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
              <div className="relative w-full ">
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-center sm:grid-cols-4 sm:gap-4">
                  {highlights.map((item) => (
                    <div key={item.label} className="flex flex-col items-center justify-start">
                      <div className="inline-flex min-h-[2.75rem] flex-col items-end justify-start leading-none sm:min-h-[3.25rem]">
                        <p className="whitespace-nowrap text-2xl font-light tracking-tight text-charcoal/70 sm:text-3xl lg:text-4xl">
                          {item.value}
                        </p>
                        {"sub" in item && item.sub && (
                          <span className="-mt-0.5 text-[12px] font-normal tracking-normal text-charcoal/70">
                            {item.sub}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 max-w-[15ch] text-xs font-semibold leading-snug text-charcoal/75 sm:text-sm">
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
