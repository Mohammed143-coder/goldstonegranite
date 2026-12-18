import Image from "next/image";
import { MapPin } from "lucide-react";
import { business } from "@/data/business";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

/**
 * Home — About & Founder section (#about).
 * Server component; compact editorial quote-card with circular portrait.
 */
export function AboutFounder() {
  return (
    <section
      id="about"
      aria-labelledby="about-founder-heading"
      className="bg-offwhite py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            // eyebrow="08 — THE FOUNDER"
            title={
              <span id="about-founder-heading">
                BUILT FROM{" "}
                <span className="serif-accent font-medium normal-case">
                  the ground up.
                </span>
              </span>
            }
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col items-center gap-8 rounded-2xl border border-line bg-ivory px-6 py-10 sm:flex-row sm:items-center md:gap-12 md:px-12 md:py-18">
            {/* Left — Circular founder portrait */}
            <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full bg-charcoal ring-4 ring-offwhite shadow-sm sm:h-52 sm:w-52">
              <Image
                src="/images/showroom/gold-stone-granite-founder.webp"
                alt={`${business.founder.name}, ${business.founder.role} of ${business.legalName}, Krishnagiri`}
                fill
                quality={75}
                loading="lazy"
                sizes="(min-width: 640px) 208px, 176px"
                className="object-cover object-center"
              />
            </div>

            {/* Right — Founder statement + right-aligned signature */}
            <div className="flex flex-1 flex-col">
              <p className="text-base leading-relaxed text-stonegray sm:text-lg max-w-4xl">
                &ldquo;25+ years of granite expertise, we treat every slab as a promise that lasts for generations. Homeowners, architects, and builders trust us for full-slab daylight viewing, fair pricing, and dependable guidance from yard to site.&rdquo;
              </p>

              <div className="mt-6 flex flex-col items-end text-right">
                <p className="text-base font-semibold text-charcoal sm:text-lg">
                  {business.founder.name}
                </p>
                <p className="text-sm text-stonegray">
                  ({business.founder.role})
                </p>
              </div>

              {/* <div className="mt-6 border-t border-line pt-4">
                <p className="flex items-start gap-2 text-xs text-stonegray sm:text-sm">
                  <MapPin
                    aria-hidden
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                  />
                  <span>{business.address}</span>
                </p>
              </div> */}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
