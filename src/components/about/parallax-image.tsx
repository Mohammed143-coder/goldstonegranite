"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  /** Aspect ratio / sizing classes for the outer frame, e.g. "aspect-[4/5]". */
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Small reusable parallax wrapper: the image drifts subtly (-6% → 6%) as the
 * frame scrolls through the viewport. Desktop only, disabled for users who
 * prefer reduced motion. The inner layer is taller than the frame so the
 * drift never reveals an edge.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        layer,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
    return () => mm.revert();
  }, [src]);

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden", className)}>
      <div
        ref={layerRef}
        className="absolute left-0 -top-[8%] h-[116%] w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={78}
          priority={priority}
          className="object-cover"
        />
      </div>
    </div>
  );
}
