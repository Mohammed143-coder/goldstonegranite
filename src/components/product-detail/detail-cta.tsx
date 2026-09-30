"use client";

import { MessageCircle } from "lucide-react";
import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { Reveal } from "@/components/shared/reveal";
import { useQuote } from "@/components/shared/quote-modal";
import { whatsappUrl } from "@/data/business";
import { cn } from "@/lib/utils";

const whatsappLightClasses =
  "inline-flex h-14 items-center justify-center gap-3 border border-ivory/40 px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:-translate-y-px hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze";

const whatsappOutlineClasses =
  "inline-flex h-14 items-center justify-center gap-3 border border-charcoal/30 px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-all duration-300 hover:-translate-y-px hover:border-charcoal hover:bg-charcoal hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze";

interface DetailCtaProps {
  productName: string;
  className?: string;
}

/**
 * Compact CTA row rendered over the product hero (dark background):
 * Request a Quote opens the global quote modal pre-filled with the stone.
 */
export function DetailCta({ productName, className }: DetailCtaProps) {
  const { openQuote } = useQuote();
  const wa = whatsappUrl(productName);

  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <StoneButton
        variant="bronze"
        size="lg"
        onClick={() => openQuote(productName)}
      >
        Request a Quote
      </StoneButton>
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={whatsappLightClasses}>
          <MessageCircle aria-hidden className="h-4 w-4" />
          WhatsApp
        </a>
      )}
    </div>
  );
}

/**
 * Final call block at the foot of the product page (light background).
 */
export function DetailCtaFooter({ productName }: { productName: string }) {
  const { openQuote } = useQuote();
  const wa = whatsappUrl(productName);

  return (
    <section
      aria-label={`Enquire about ${productName}`}
      className="border-t border-line bg-ivory py-20 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1440px] px-5 text-center sm:px-8">
        <p className="eyebrow">NEXT STEP</p>
        <h2 className="display-2 mt-4 text-4xl text-charcoal sm:text-5xl lg:text-6xl">
          LIKE THIS STONE?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-stonegray sm:text-lg">
          Ask us about availability, pricing and project requirements.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <StoneButton
            variant="primary"
            size="lg"
            onClick={() => openQuote(productName)}
          >
            Request a Quote
          </StoneButton>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className={whatsappOutlineClasses}
            >
              <MessageCircle aria-hidden className="h-4 w-4" />
              WhatsApp
            </a>
          )}
          <StoneLink href="/products" variant="outline" size="lg" withArrow>
            Explore More Stones
          </StoneLink>
        </div>
      </Reveal>
    </section>
  );
}
