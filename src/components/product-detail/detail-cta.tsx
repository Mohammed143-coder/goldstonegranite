"use client";

import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { Reveal } from "@/components/shared/reveal";
import { useQuote } from "@/components/shared/quote-modal";
import { cn } from "@/lib/utils";

interface DetailCtaProps {
  productName: string;
  className?: string;
}

/**
 * Compact CTA row below the specification table:
 * Request a Quote opens the global quote modal pre-filled with the stone.
 */
export function DetailCta({ productName, className }: DetailCtaProps) {
  const { openQuote } = useQuote();

  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <StoneButton
        variant="primary"
        size="lg"
        onClick={() => openQuote(productName)}
      >
        Request a Quote
      </StoneButton>
      <StoneLink href="/products/" variant="outline" size="lg" withArrow>
        Explore More Stones
      </StoneLink>
    </div>
  );
}

/**
 * Final call block at the foot of the product page (light background).
 */
export function DetailCtaFooter({ productName }: { productName: string }) {
  const { openQuote } = useQuote();
  // const wa = whatsappUrl(productName);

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
          {/* {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className={whatsappOutlineClasses}
            >
              <MessageCircle aria-hidden className="h-4 w-4" />
              WhatsApp
            </a>
          )} */}
          <StoneLink href="/products" variant="outline" size="lg" withArrow>
            Explore More Stones
          </StoneLink>
        </div>
      </Reveal>
    </section>
  );
}
