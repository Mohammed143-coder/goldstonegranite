"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    q: "Where is the GoldStone Granites showroom located in Krishnagiri?",
    a: "GoldStone Granites is located at S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam (Jagadevi), Bargur Taluk, Krishnagiri District, Tamil Nadu 635203. Our factory outlet and slab display yard sit directly along the Bargur–Thiruvannamalai highway corridor for walk-in homeowners, architects, and builders.",
  },
  {
    q: "Can I inspect full granite slabs in person or via video before buying?",
    a: "Yes. GoldStone Granites welcomes walk-in visits at our Jagadevipalayam, Krishnagiri yard to inspect full-size slabs in natural daylight, compare mineral veining, and check surface polish. For out-of-station buyers in Andhra Pradesh, Mandya, and Shivamogga (Shimoga), we arrange live WhatsApp video walkthroughs and tag your selected slabs before dispatch.",
  },
  {
    q: "What determines factory-direct granite prices per sq. ft. in Krishnagiri?",
    a: "Factory-direct granite rates at GoldStone Granites depend on the stone variety, slab thickness (typically 16mm to 20mm), surface finish, and lot uniformity. Sourcing directly from our Krishnagiri outlet avoids multi-tier retail markups—share your preferred variety and approximate square footage to receive an itemized per-sq.-ft. estimate.",
  },
  {
    q: "Which granite varieties are best for Indian kitchen countertops and flooring?",
    a: "For scratch- and heat-resistant kitchen countertops, dense dark granites such as Absolute Black, Black Galaxy, Black Pearl, and Tan Brown are widely preferred. For cool, bright residential flooring and staircases, GoldStone Granites stocks popular light and warm varieties including Chima Pink, Kashmir White, Colonial White, and Viscount White.",
  },
  {
    q: "What slab thicknesses and surface finishes are available at GoldStone Granites?",
    a: "GoldStone Granites stocks full granite slabs primarily in 18mm and 20mm thicknesses across multiple surface finishes. Mirror-polished slabs are stocked for flooring and kitchen countertops, while leather, honed, and flamed finishes are available for exterior cladding, bathrooms, and anti-skid pathways.",
  },
  {
    q: "Do you handle wholesale and bulk granite orders for builders and contractors?",
    a: "Yes. GoldStone Granites supplies both individual residential builds and bulk commercial, apartment, and dealer orders with GST billing. Builders and contractors can inspect ready-stock multi-slab lots at our Bargur, Krishnagiri yard for consistent shade matching across large floor areas.",
  },
  {
    q: "Does GoldStone Granites deliver outside Krishnagiri across South India?",
    a: "Yes. From our Krishnagiri showroom, GoldStone Granites arranges cushioned truck transport across Tamil Nadu, Andhra Pradesh, Karnataka (including Mandya and Shivamogga / Shimoga), Kerala, and Puducherry. Freight schedules and unloading details are confirmed upfront based on site location and order volume.",
  },
  {
    q: "Krishnagiri, Bargur or Jagadevi: Where Does Your Granite Come From?",
    a: "Goldstone Granites operates directly in the Krishnagiri–Bargur granite belt at Jagadevipalayam, Bargur Taluk, Krishnagiri – 635203. We source both local Tamil Nadu granite blocks and selected popular stones from Andhra Pradesh, Karnataka, and North India so you can inspect full slabs in one yard.",
  },
  {
    q: "Granite Manufacturer vs Dealer: Which Should You Buy From and Why?",
    a: "Buying from a factory-direct yard like Goldstone Granites gives you wider full-slab lot choice, clearer shade grading, and lower markup than a city retail dealer showroom. A local dealer is mainly helpful only when you need one or two tiny cut pieces quickly.",
  },
  {
    q: "What Is the Current Granite Price Per Sq Ft in Chennai?",
    a: "In Chennai and Krishnagiri markets, common South Indian flooring granites generally start around ₹65–₹90 per sq. ft., while mid-range brown, black, and white varieties typically range around ₹90–₹185+ per sq. ft. Rare colours and thicker specialty finishes cost more, excluding transport, cutting, and laying—request a live quote for exact rates.",
  },
  {
    q: "Where to Buy Cheap Granite in Tamil Nadu Without Losing Quality?",
    a: "Buying directly from stone yards in the Krishnagiri–Bargur–Hosur granite belt cuts out middleman margins compared to city retail showrooms. Always inspect full slabs in daylight for hairline cracks, even mirror polish, and uniform thickness before loading.",
  },
  {
    q: "20mm or 30mm Granite Slab? Which Thickness Suits Your Kitchen?",
    a: "20mm is the standard choice for most modern Indian kitchen countertops and modular cabinets because it is strong, lighter to lift, and more budget-friendly. Choose 30mm if your kitchen has heavy unsupported overhangs, a large island counter, or you want a bold thick edge.",
  },
  {
    q: "Which Granite Colour Hides Kitchen Stains Best, Black or Brown?",
    a: "Both dark colours handle daily Indian cooking well. Deep black stones like Black Galaxy or Black Pearl hide dark oil splashes and turmeric marks easily, while speckled browns like Tan Brown or Coffee Brown hide everyday dust, dry crumbs, and light water spots even better between wipes.",
  },
  {
    q: "Lapotra Granite: Why More Home Owners Choose It for Floors",
    a: "Lapotra granite has a soft satin sheen with light texture instead of a high-gloss mirror surface. It gives better foot grip when slightly wet, reduces harsh light glare, and hides footprints and everyday dust well on living room floors and staircases.",
  },
  {
    q: "Granite or Tiles: Which One Should You Pick for Your Home Flooring?",
    a: "Natural granite is denser, lasts for decades under heavy foot traffic, and can be re-polished years later, making it ideal for living rooms, kitchens, stairs, and outdoor steps. Tiles offer uniform printed designs, faster laying, and lower upfront cost for quick renovations or tight budgets.",
  },
] as const;

export const FAQS = HOME_FAQS;

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

/**
 * Home — Lightweight FAQ accordion using CSS grid-template-rows transition.
 * Renders all answers in initial DOM + FAQPage JSON-LD for SEO, AEO & GEO.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-offwhite py-24 sm:py-32"
    >
      {/* Structured data matching visible Q&A content 1:1 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            // eyebrow="10 — QUESTIONS & ANSWERS"
            title={
              <span id="faq-heading">
                FREQUENT{" "}
                <span className="serif-accent font-medium normal-case">
                  questions.
                </span>
              </span>
            }
            description="Direct answers on visiting our Jagadevipalayam, Krishnagiri showroom, factory-direct slab specs, and South India delivery."
          />

          {/* SXO Conversion Prompt under sticky heading */}
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-sm leading-relaxed text-stonegray">
              Need lot availability, a per-sq.-ft. rate estimate, or a live
              video walkthrough of ready-stock slabs?
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-charcoal underline decoration-bronze underline-offset-4 transition-colors hover:text-bronze"
              >
                Request Slab Quote
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/wholesale-granite-supplier-in-south-india"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-stonegray transition-colors hover:text-charcoal"
              >
                Delivery Corridors
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-line">
          {HOME_FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            const buttonId = `faq-button-${i}`;
            const panelId = `faq-panel-${i}`;

            return (
              <div key={item.q} className="border-b border-line">
                <h3 className="m-0 font-normal">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  >
                    <span className="font-medium text-lg text-charcoal/70 ">
                      {item.q}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 shrink-0 text-bronze transition-transform duration-300 ease-out",
                        isOpen && "rotate-45"
                      )}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-stonegray sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}