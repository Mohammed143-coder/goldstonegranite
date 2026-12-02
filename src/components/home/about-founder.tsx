import Image from "next/image";
import { MapPin } from "lucide-react";
import { business } from "@/data/business";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

/**
 * Home — About & Founder section (#about).
 * Server component; entrances via <Reveal>.
 */
export function AboutFounder() {
  return (
    <section
      id="about"
      aria-labelledby="about-founder-heading"
      className="bg-offwhite py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Founder portrait frame (replace src with founder portrait when ready) */}
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
              <Image
                src="/images/showroom/gold-stone-granite-founder.webp"
                alt={`${business.founder.name}, ${business.founder.role} of ${business.legalName}, Krishnagiri`}
                fill
                quality={80}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <p className="eyebrow-light">{business.founder.role}</p>
                <p className="display-2 mt-1 text-xl sm:text-2xl">
                  {business.founder.name}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Founder story */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="11 — THE FOUNDER"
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

          <Reveal delay={120}>
            <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-stonegray sm:text-lg">
              <p>
                Goldstone Granites was built from scratch through persistence,
                hands-on grit, and a deep respect for natural stone — starting
                from the yard floor and earning trust one slab at a time.
              </p>
              <p>
                Our founder&rsquo;s principle has never changed: stand behind
                every block, show the full slab under honest light, and treat
                every homeowner and contractor with the same straight-talking
                care.
              </p>
              <p>
                What began as a determined vision in Krishnagiri&rsquo;s granite
                belt now serves homes, architects, and wholesale buyers across
                South India.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 border-t border-line pt-6">
              <p className="flex items-start gap-2.5 text-sm text-charcoal">
                <MapPin
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                />
                <span>{business.address}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
