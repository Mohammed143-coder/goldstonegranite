"use client";

import Image from "next/image";
import { useQuote } from "@/components/shared/quote-modal";
import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { Reveal } from "@/components/shared/reveal";

/**
 * 10 — FINAL CTA. Full-width dark texture with grain, centered ask.
 */
export function FinalCta() {
  const { openQuote } = useQuote();

  return (
    <section aria-labelledby="final-cta-heading" className="grain relative overflow-hidden bg-charcoal">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/cta/cta-dark.jpg"
          alt=""
          fill
          quality={80}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-32 text-center sm:px-8 sm:py-40">
        <Reveal>
          <p className="eyebrow-light">10 — BEGIN</p>
        </Reveal>
        <Reveal delay={90}>
          <h2
            id="final-cta-heading"
            className="display-1 mx-auto mt-6 max-w-3xl text-4xl text-ivory sm:text-6xl lg:text-7xl"
          >
            FIND THE STONE FOR YOUR{" "}
            <span className="serif-accent font-medium normal-case text-sand">
              space.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={170}>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/70 sm:text-base">
            Explore the collection or speak with Goldstone Granites about your
            project.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <StoneLink href="/products" variant="bronze" size="lg" withArrow>
              Explore Collection
            </StoneLink>
            <StoneButton
              variant="light"
              size="lg"
              onClick={() => openQuote()}
            >
              Request a Quote
            </StoneButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
