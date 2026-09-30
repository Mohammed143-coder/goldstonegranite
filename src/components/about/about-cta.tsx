"use client";

import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { useQuote } from "@/components/shared/quote-modal";
import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { cn } from "@/lib/utils";

interface AboutCtaProps {
  className?: string;
}

/**
 * Client CTA pair used on /about — a directions link plus the quote modal
 * trigger (useQuote is client-only, so the About page stays a server
 * component and delegates this pair here).
 */
export function AboutCta({ className }: AboutCtaProps) {
  const { openQuote } = useQuote();

  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <StoneLink
        href={business.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
      >
        <span className="inline-flex items-center gap-2">
          Get Directions
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </StoneLink>
      <StoneButton variant="bronze" withArrow onClick={() => openQuote()}>
        Request a Quote
      </StoneButton>
    </div>
  );
}
