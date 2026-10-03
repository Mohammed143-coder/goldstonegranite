"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * HeroArchitecturalFrame — ultra-subtle corner marks and measurement
 * lines that frame the scene. Aria-hidden decoration only.
 * Opacity is driven 0 → max 0.22 by the parent GSAP scroll timeline.
 */

interface Props { className?: string }

export const HeroFrame = forwardRef<HTMLDivElement, Props>(
  function HeroFrame({ className }, ref) {
    return (
      <div
        ref={ref}
        data-hero-frame
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 will-change-transform", className)}
        style={{ opacity: 0 }}
      >
        {/* Corner marks */}
        {(["tl","tr","bl","br"] as const).map((corner) => {
          const isRight  = corner.endsWith("r");
          const isBottom = corner.startsWith("b");
          const d = isRight
            ? isBottom ? "M40 0 V40 H0" : "M40 40 V0 H0"
            : isBottom ? "M0  0 V40 H40" : "M0 40 V0 H40";
          return (
            <svg
              key={corner}
              className={cn(
                "absolute h-8 w-8 text-bronze/25 sm:h-10 sm:w-10",
                isRight  ? "right-[7%] sm:right-[9%]" : "left-[7%] sm:left-[9%]",
                isBottom ? "bottom-[11%] sm:bottom-[13%]" : "top-[10%] sm:top-[12%]"
              )}
              viewBox="0 0 40 40"
              fill="none"
            >
              <path d={d} stroke="currentColor" strokeWidth="0.8" />
            </svg>
          );
        })}

        {/* Horizontal rules */}
        <span
          className="absolute left-[9%] right-[9%] top-[10%] block h-px bg-bronze/10 sm:top-[12%]"
          style={{ transformOrigin: "center" }}
        />
        <span
          className="absolute bottom-[11%] left-[9%] right-[9%] block h-px bg-bronze/10 sm:bottom-[13%]"
          style={{ transformOrigin: "center" }}
        />

        {/* Slab label — desktop only */}
        <div className="absolute right-[8%] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex">
          <span className="h-20 w-px bg-bronze/18" />
          <p className="text-[8px] font-semibold uppercase tracking-[0.38em] text-bronze/35">Slab</p>
          <span className="h-20 w-px bg-bronze/18" />
        </div>
      </div>
    );
  }
);
