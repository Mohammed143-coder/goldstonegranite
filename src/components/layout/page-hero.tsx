"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  dark?: boolean;
}

/**
 * Interior page hero. With image: dark cinematic band with subtle parallax.
 * Without image: editorial typographic hero on ivory.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  dark = true,
}: PageHeroProps) {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!image) return;
    const el = imgRef.current;
    if (!el) return;
    let active = true;
    let revert: (() => void) | undefined;
    import("@/lib/gsap").then(({ gsap, prefersReducedMotion }) => {
      if (!active || prefersReducedMotion()) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-hero]"),
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
      revert = () => ctx.revert();
    });
    return () => {
      active = false;
      revert?.();
    };
  }, [image]);

  if (!image) {
    return (
      <section
        data-hero
        className={cn(
          "relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-44",
          dark ? "bg-charcoal text-ivory" : "bg-ivory"
        )}
      >
        <div className="mx-auto max-w-[1440px]">
          <p className={cn("eyebrow", dark && "text-sand")}>{eyebrow}</p>
          <h1 className="display-1 mt-5 text-5xl sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mt-6 max-w-xl text-base leading-relaxed sm:text-lg",
                dark ? "text-ivory/70" : "text-stonegray"
              )}
            >
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      data-hero
      className="relative min-h-[420px] overflow-hidden bg-charcoal sm:min-h-[500px] lg:min-h-[540px]"
    >
      <div ref={imgRef} className="absolute inset-0 -top-[12%] h-[124%]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          quality={70}
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/35" />
      <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] flex-col justify-end px-5 pb-14 pt-28 sm:min-h-[500px] sm:px-8 sm:pb-20 sm:pt-36 lg:min-h-[540px]">
        <div>
          <p className="eyebrow-light">{eyebrow}</p>
          <h1 className="display-1 mt-4 max-w-4xl text-3xl text-ivory sm:mt-5 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:mt-6 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
