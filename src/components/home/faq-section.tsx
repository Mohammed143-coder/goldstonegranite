"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Where is Goldstone Granites located?",
    a: "Our showroom and slab yard are located at S.No. 405/1B, Thiruvannamalai Main Road, Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, India.",
  },
  {
    q: "Can I visit the showroom to inspect full granite slabs?",
    a: "Yes. We encourage walk-in visits so you can inspect full slabs under natural and showroom lighting, compare colour variation, and feel the surface finish before deciding.",
  },
  {
    q: "Do you handle wholesale and bulk granite enquiries?",
    a: "Yes. We support both residential home buyers and wholesale, builder, and contractor enquiries. Share your required stone and approximate square footage to check lot availability.",
  },
  {
    q: "Which granite varieties are suitable for kitchen countertops?",
    a: "Dense dark and speckled granites such as Black Galaxy, Absolute Black, Black Pearl, and Tan Brown, as well as light varieties like Viscount White and White Galaxy, are popular choices for kitchen worktops.",
  },
  {
    q: "What finishes and thicknesses are available?",
    a: "Polished slabs are the primary choice for countertops and flooring, with additional finishes and slab thicknesses available depending on the specific lot. Contact our team to confirm current stock specs.",
  },
  {
    q: "Do you supply outside Krishnagiri across South India?",
    a: "Yes. From Krishnagiri, we serve customers across Tamil Nadu, Kerala, Puducherry, Mandya, Shivamogga, and Andhra Pradesh. Delivery logistics are confirmed per order based on site location.",
  },
] as const;

/**
 * Home — Lightweight FAQ accordion using CSS grid-template-rows transition.
 * Zero heavy animation libraries or layout shift, protecting Lighthouse scores.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-offwhite py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="13 — QUESTIONS & ANSWERS"
            title={
              <span id="faq-heading">
                FREQUENT{" "}
                <span className="serif-accent font-medium normal-case">
                  questions.
                </span>
              </span>
            }
            description="Straightforward answers about visiting our Krishnagiri showroom, slab selection, and bulk enquiries."
          />
        </div>

        <div className="border-t border-line">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  <span className="display-2 text-lg text-charcoal sm:text-xl">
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

                <div
                  id={panelId}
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
