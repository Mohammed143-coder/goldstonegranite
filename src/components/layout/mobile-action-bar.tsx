"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import { business, whatsappUrl } from "@/data/business";
import { useQuote } from "@/components/shared/quote-modal";

/**
 * Mobile bottom action bar — CALL / WHATSAPP / QUOTE.
 * Hidden automatically when phone/whatsapp are not configured.
 * Respects bottom safe-area insets and never covers the footer
 * (a spacer is rendered in layout.tsx).
 */
export function MobileActionBar() {
  const { openQuote } = useQuote();
  const wa = whatsappUrl();

  if (!business.phone && !wa) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-offwhite/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2.5 backdrop-blur-md md:hidden">
        <button
          onClick={() => openQuote()}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-charcoal text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory"
        >
          <FileText className="h-4 w-4" aria-hidden />
          Request a Quote
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[65] grid grid-cols-3 border-t border-line bg-offwhite/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      {business.phone && (
        <a
          href={`tel:${business.phone}`}
          className="flex h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call
        </a>
      )}
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </a>
      )}
      <button
        onClick={() => openQuote()}
        className="flex h-14 flex-col items-center justify-center gap-0.5 bg-charcoal text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory"
      >
        <FileText className="h-4 w-4" aria-hidden />
        Quote
      </button>
    </div>
  );
}

/** Spacer that prevents the fixed bar from covering page ends. */
export function MobileActionBarSpacer() {
  return <div aria-hidden className="h-[calc(3.5rem+env(safe-area-inset-bottom))] md:hidden" />;
}
