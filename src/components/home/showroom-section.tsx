"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { business } from "@/data/business";
import { useQuote } from "@/components/shared/quote-modal";
import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { Reveal } from "@/components/shared/reveal";

/**
 * 09 — THE SHOWROOM. Layered architectural images + invitation CTAs.
 * Client component so the "Plan a Visit" button can open the quote modal.
 */
export function ShowroomSection() {
  const { openQuote } = useQuote();

  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Layered images */}
        <div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/showroom/showroom-01.jpg"
                alt="Granite slabs displayed upright under warm spotlights in the Goldstone Granites showroom"
                fill
                quality={80}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={160} className="relative z-10 -mt-12 ml-6 w-[55%] sm:ml-12">
            <div className="relative aspect-[4/3] border-8 border-offwhite shadow-xl">
              <Image
                src="/images/showroom/yard-01.jpg"
                alt="Rows of polished granite slabs standing on A-frame racks in the storage yard"
                fill
                quality={75}
                sizes="(min-width: 1024px) 25vw, 55vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Copy + CTAs */}
        <div>
          <Reveal>
            <p className="eyebrow">09 — THE SHOWROOM</p>
            <h2 className="display-2 mt-4 text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              SEE THE STONE.{" "}
              <span className="serif-accent font-medium normal-case">feel</span>{" "}
              THE DIFFERENCE.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stonegray sm:text-lg">
              Photographs give you an idea. The showroom gives you the truth —
              full slabs under real light, textures you can run your hand
              across, tones you can compare side by side.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 flex items-center gap-2.5 text-sm text-charcoal">
              <MapPin aria-hidden className="h-4 w-4 shrink-0 text-bronze" />
              {business.name}, {business.region}, {business.state}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <StoneLink
                variant="outline"
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </StoneLink>
              <StoneButton variant="primary" onClick={() => openQuote()}>
                Plan a Visit
              </StoneButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
