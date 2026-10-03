"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * HeroStone — the granite slab panel.
 *
 * Three sub-layers stacked via CSS:
 *   1. Ambient shadow plane (behind, blurred)
 *   2. Granite image (object-fit cover)
 *   3. Edge vignette + specular sheen (in front)
 *
 * All transform/opacity animation is applied by the parent (HeroScene).
 */

interface HeroStoneProps {
  className?: string;
}

export const HeroStone = forwardRef<HTMLDivElement, HeroStoneProps>(
  function HeroStone({ className }, ref) {
    return (
      <div
        ref={ref}
        data-hero-stone
        className={cn("relative will-change-transform", className)}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Ambient shadow — sits behind the slab, moves independently */}
        <div
          aria-hidden
          className="absolute inset-x-[-6%] bottom-[-6%] top-[-3%] rounded-sm bg-black/45 blur-3xl"
          style={{ transform: "translateZ(-1px) translateY(10%)" }}
        />

        {/* Slab face */}
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src="/images/hero/home-hero.jpg"
            alt="Large polished granite slab — natural mineral grain and deep lustre"
            fill
            priority
            quality={90}
            sizes="(min-width: 1280px) 52vw, (min-width: 768px) 70vw, 90vw"
            className="object-cover object-center"
          />

          {/* Edge vignette — reinforces mass */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.30) 100%)",
            }}
          />

          {/* Specular sheen — subtle highlight that shifts with mouse */}
          <div
            data-stone-sheen
            aria-hidden
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 48%, rgba(0,0,0,0.04) 100%)",
            }}
          />
        </div>
      </div>
    );
  }
);
