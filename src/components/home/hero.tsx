"use client";

import { useEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { StoneButton, StoneLink } from "@/components/shared/stone-button";
import { useQuote } from "@/components/shared/quote-modal";

/**
 * Full-screen cinematic hero.
 * Load timeline: image scale 1.04 → 1, headline lines stagger up,
 * architectural rule draws in, meta fades. Scroll: image drifts up
 * (-12%) while content sinks + fades — transform/opacity only.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueLineRef = useRef<HTMLSpanElement>(null);
  const { openQuote } = useQuote();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let mm: gsap.MatchMedia | undefined;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        // Static, fully visible composition — no timelines.
        gsap.set("[data-hero-line], [data-hero-fade]", { opacity: 1, y: 0 });
        gsap.set("[data-hero-rule]", { scaleX: 1 });
        return;
      }

      // ── Load timeline (initial states come from CSS classes to
      //    avoid a first-paint flash before hydration) ────────────
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        bgRef.current,
        { scale: 1.04 },
        { scale: 1, duration: 1.8, ease: "power2.out" },
        0
      )
        .to(
          "[data-hero-line]",
          { y: 0, opacity: 1, duration: 1.1, stagger: 0.12 },
          0.35
        )
        .to("[data-hero-rule]", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.9)
        .to(
          "[data-hero-fade]",
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 },
          0.75
        );

      // Scroll cue — thin looping line.
      if (cueLineRef.current) {
        gsap.fromTo(
          cueLineRef.current,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            transformOrigin: "bottom",
            duration: 1.3,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.15,
          }
        );
      }

      // ── Scroll parallax (scrub, transform only; bg parallax desktop-only so mobile inset-0 never exposes bottom gap) ──
      mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(bgRef.current, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      gsap.to(contentRef.current, {
        yPercent: 25,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-cue]", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=240",
          scrub: true,
        },
      });
    }, section);

    return () => {
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Goldstone Granites — granite and natural stone showroom"
      className="grain relative min-h-svh overflow-hidden bg-[#0b0b0a] sm:h-[80vh] md:h-[83vh] sm:min-h-0"
    >
      {/* Responsive hero artwork: dedicated portrait slab on mobile (<768px), widescreen on md+ */}
      <div
        ref={bgRef}
        className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#523716] via-[#7c5925] to-[#16120c] will-change-transform md:inset-x-0 md:-bottom-[16%] md:-top-[2%] md:bg-none"
      >
        <picture className="block h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet="/images/hero/goldstone-home-hero.webp"
          />
          <img
            src="/images/hero/mobile-hero.webp"
            alt="Polished Alaska Gold granite slab on an architectural easel in Goldstone Granites' black-and-gold showroom"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover md:object-cover md:px-0"
          />
        </picture>

        {/* Soft black-and-gold vignette overlays for crisp text contrast */}
        {/* <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#0b0b0a]/85 via-[#0b0b0a]/25 to-[#0b0b0a]/45"
        /> */}
        
      </div>

      {/* Content — centered on mobile for balanced clearance; bottom-left on sm+ */}
      <div className="relative flex min-h-svh items-center pt-20 sm:absolute sm:inset-0 sm:min-h-0 sm:items-end sm:pt-0">
        <div
          ref={contentRef}
          className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-4 sm:px-8 sm:pb-16 sm:pt-0 lg:pb-20"
        >
          {/* <p
            data-hero-fade
            style={{
              transform: "translateY(16px)",
              opacity: 0,
              backgroundImage:
                "linear-gradient(135deg, #fdeab1 0%, #f6cf7c 35%, #b8802e 70%, #694515 100%)",
            }}
            className="hidden md:block text-white md:eyebrow-light mb-3 bg-clip-text text-[11px] font-semibold tracking-[0.22em]  md:text-transparent sm:mb-5 sm:text-xs sm:tracking-[0.28em]"
          >
            Jagadevipalayam, Bargur Tk &middot; KRISHNAGIRI
          </p> */}

          {/* <h1 className="display-1 text-ivory">
            <span
              data-hero-line
              style={{ transform: "translateY(16px)" }}
              className="serif-accent block text-[15vw] leading-[0.9] md:text-[9rem] "
            >
              GoldStone
            </span>
            <span
              data-hero-line
              style={{ transform: "translateY(16px)" }}
              className="block text-[14vw] leading-[0.9] sm:text-[11vw] lg:text-[9rem]"
            >
              <span className="serif-accent font-medium normal-case tracking-normal">
                Granites
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="mt-4 text-sm uppercase tracking-[0.22em] text-white md:text-ivory/90 sm:mt-6 sm:text-sm sm:tracking-[0.3em]"
          >
            STONE THAT MAKES THE SPACE.
          </p>

          <span
            data-hero-rule
            aria-hidden
            style={{
              transform: "scaleX(0)",
              transformOrigin: "left center",
              backgroundImage:
                "linear-gradient(90deg, #f6cf7c 0%, #b8802e 65%, #694515 100%)",
            }}
            className="mt-4 block h-px w-44 sm:mt-6"
          />

          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-white md:text-ivory/90 sm:mt-6 lg:text-base"
          >
            Goldstone Granite, Krishnagiri's wholesale granite showroom, supplies top notch slabs for homes, interiors, and projects across South India.</p>

          <div
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4"
          >
            <StoneLink href="/products" variant="light" withArrow size="lg">
              Explore Collection
            </StoneLink>
            <StoneButton
              variant="light"
              size="lg"
              onClick={() => openQuote()}
            >
              Request a Quote
            </StoneButton>
          </div> */}

          {/* Mobile location line */}
          {/* <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="text-white font-bold md:eyebrow-light mt-6 text-[10px] sm:mt-10 lg:hidden"
          >
            KRISHNAGIRI • TAMIL NADU
          </p> */}
        </div>
      </div>

      {/* Vertical location tag — desktop */}
      {/* <div
        data-hero-fade
        aria-hidden
        style={{ transform: "translateY(16px)", opacity: 0 }}
        className="pointer-events-none absolute bottom-36 right-8 hidden lg:block"
      >
        <p className="eyebrow-light text-[10px] tracking-[0.45em] [writing-mode:vertical-rl]">
          KRISHNAGIRI • TAMIL NADU
        </p>
      </div> */}

      {/* Scroll cue */}
      <div
        data-hero-cue
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <p className="eyebrow-light text-[9px] tracking-[0.4em]">SCROLL</p>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/40">
          <span
            ref={cueLineRef}
            className="absolute inset-0 block w-px bg-bronze"
          />
        </span>
      </div>
    </section>
  );
}
