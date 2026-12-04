"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const { openQuote } = useQuote();

  // Load hero video on first user interaction so initial page load stays ~550 KiB.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;
    const events = ["pointerdown", "scroll", "keydown"] as const;
    const startVideo = () => {
      events.forEach((ev) => window.removeEventListener(ev, startVideo));
      video.src = "/videos/stones-hero.mp4";
      video.load();
      video.play().catch(() => {});
    };
    events.forEach((ev) =>
      window.addEventListener(ev, startVideo, { once: true, passive: true })
    );
    return () => events.forEach((ev) => window.removeEventListener(ev, startVideo));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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

      // ── Scroll parallax (scrub, transform only) ────────────────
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

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Goldstone Granites — granite and natural stone showroom"
      className="grain relative min-h-svh overflow-hidden bg-charcoal sm:h-svh sm:min-h-[620px]"
    >
      {/* Background image + gradient overlays */}
      {/* <div ref={bgRef} className="absolute inset-0 will-change-transform">
        {/* <Image
          src="/images/hero/home-hero.jpg"
          alt="Large polished granite slabs standing upright in a warmly lit stone showroom"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover"
        /> 
        <video
          muted
          loop
          playsInline
          autoPlay
          
          preload="metadata"
          poster="/images/hero/home-hero.jpg"
        >
          <source
            src="/videos/stones-hero.mp4"
            type="video/mp4"
          />
        </video>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-charcoal/45 via-transparent to-transparent"
        />
      </div> */}
      {/* Background poster + deferred video + gradient overlays */}
      <div
        ref={bgRef}
        className="absolute inset-0 overflow-hidden will-change-transform"
      >
        <Image
          src="/images/hero/home-hero.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          fetchPriority="high"
          quality={70}
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Dark overlay */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/25"
        />

        {/* Left-side readability overlay */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-charcoal/45 via-transparent to-transparent"
        />
      </div>

      {/* Content — centered on mobile for balanced clearance; bottom-left on sm+ */}
      <div className="relative flex min-h-svh items-center pt-20 sm:absolute sm:inset-0 sm:min-h-0 sm:items-end sm:pt-0">
        <div
          ref={contentRef}
          className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-4 sm:px-8 sm:pb-28 sm:pt-0 lg:pb-32"
        >
          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="eyebrow-light mb-3 text-[10px] tracking-[0.18em] sm:mb-5 sm:text-[11px] sm:tracking-[0.26em]"
          >
            GOLDSTONE GRANITES &middot; KRISHNAGIRI
          </p>

          <h1 className="display-1 text-ivory">
            <span
              data-hero-line
              style={{ transform: "translateY(16px)" }}
              className="block text-[14vw] leading-[0.9] lg:text-[9rem]"
            >
              Natural
            </span>
            <span
              data-hero-line
              style={{ transform: "translateY(16px)" }}
              className="block text-[14vw] leading-[0.9] sm:text-[11vw] lg:text-[9rem]"
            >
              <span className="serif-accent font-medium normal-case tracking-normal">
                stones
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="mt-4 text-sm uppercase tracking-[0.22em] text-ivory/85 sm:mt-6 sm:text-sm sm:tracking-[0.3em]"
          >
            STONE THAT MAKES THE SPACE.
          </p>

          <span
            data-hero-rule
            aria-hidden
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="mt-4 block h-px w-44 bg-bronze sm:mt-6"
          />

          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70 sm:mt-6 lg:text-base"
          >
Goldstone Granites, Krishnagiri's wholesale granite showroom, supplies top notch slabs for homes, interiors, and projects across South India.          </p>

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
          </div>

          {/* Mobile location line */}
          <p
            data-hero-fade
            style={{ transform: "translateY(16px)", opacity: 0 }}
            className="eyebrow-light mt-6 text-[10px] sm:mt-10 lg:hidden"
          >
            KRISHNAGIRI • TAMIL NADU
          </p>
        </div>
      </div>

      {/* Vertical location tag — desktop */}
      <div
        data-hero-fade
        aria-hidden
        style={{ transform: "translateY(16px)", opacity: 0 }}
        className="pointer-events-none absolute bottom-10 right-8 hidden lg:block"
      >
        <p className="eyebrow-light text-[10px] tracking-[0.45em] [writing-mode:vertical-rl]">
          KRISHNAGIRI • TAMIL NADU
        </p>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-cue
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <p className="eyebrow-light text-[9px] tracking-[0.4em]">SCROLL</p>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
          <span
            ref={cueLineRef}
            className="absolute inset-0 block w-px bg-bronze"
          />
        </span>
      </div>
    </section>
  );
}
