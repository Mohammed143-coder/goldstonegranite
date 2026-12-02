"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const STEPS = [
  {
    word: "GRANITE",
    caption: "100% natural granite slabs — real depth, never a print.",
  },
  {
    word: "TEXTURE",
    caption: "Polished, leather, and flamed finishes for every light.",
  },
  {
    word: "COLOUR",
    caption: "From jet blacks and crisp whites to warm natural grains.",
  },
  {
    word: "MATERIAL",
    caption: "Dense & heat-resistant 18–20mm slabs built for kitchens, staircases and flooring.",
  },
  {
    word: "SPACE",
    caption: "Factory-direct from Krishnagiri for homes and projects.",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 02 — Signature pinned setpiece (desktop): a slab travels across the
 * screen while giant words crossfade behind it and captions update.
 * One scrubbed timeline; pinned for +=250%. Mobile / reduced-motion
 * fall back to a simple static composition with Reveal entrances.
 */
export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const words = gsap.utils.toArray<HTMLElement>("[data-sig-word]");
        const captions = gsap.utils.toArray<HTMLElement>("[data-sig-cap]");

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=250%",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Slab: left → centre (growing) → right, -4° → +4°.
        tl.fromTo(
          slabRef.current,
          { xPercent: -40, rotate: -4, scale: 1 },
          { xPercent: 0, rotate: 0, scale: 1.08, duration: 2.5 },
          0
        ).to(slabRef.current, { xPercent: 40, rotate: 4, scale: 1, duration: 2.5 }, 2.5);

        // Words + captions crossfade in step windows (total 5 units).
        words.forEach((word, i) => {
          if (i === 0) {
            tl.to(word, { opacity: 0, duration: 0.4 }, 0.6);
          } else {
            tl.fromTo(word, { opacity: 0 }, { opacity: 1, duration: 0.4 }, i - 0.4);
            if (i < words.length - 1) {
              tl.to(word, { opacity: 0, duration: 0.4 }, i + 0.6);
            }
          }
        });
        captions.forEach((cap, i) => {
          if (i === 0) {
            tl.to(cap, { opacity: 0, duration: 0.3 }, 0.6);
          } else {
            tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.3 }, i - 0.35);
            if (i < captions.length - 1) {
              tl.to(cap, { opacity: 0, duration: 0.3 }, i + 0.65);
            }
          }
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 text-center sm:px-8 sm:pt-32">
        <SectionHeading
          align="center"
          eyebrow="02 — SEE IT DIFFERENTLY"
          title={
            <>
              SEE THE STONE{" "}
              <span className="serif-accent font-medium normal-case">differently.</span>
            </>
          }
        />
      </div>

      {/* ── Desktop pinned stage ─────────────────────────────────── */}
      <div
        ref={stageRef}
        className="relative hidden h-screen overflow-hidden lg:block"
      >
        {/* Giant background words */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 grid place-items-center"
        >
          {STEPS.map((s, i) => (
            <span
              key={s.word}
              data-sig-word
              className={`display-1 [grid-area:1/1] whitespace-nowrap text-[18vw] leading-none text-charcoal/5 ${
                i === 0 ? "" : "opacity-0"
              }`}
            >
              {s.word}
            </span>
          ))}
        </div>

        {/* Travelling slab */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={slabRef}
            className="relative aspect-[3/4] w-[min(44vw,51vh)] shadow-2xl will-change-transform"
          >
            <Image
              src="/images/products/tan-brown/hero.jpg"
              alt="Tan Brown granite slab with deep reddish-brown mineral mosaic"
              fill
              quality={85}
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Updating caption + counter */}
        <div className="absolute bottom-10 left-8 grid xl:left-12">
          {STEPS.map((s, i) => (
            <div
              key={s.word}
              data-sig-cap
              className={`[grid-area:1/1] ${i === 0 ? "" : "opacity-0"}`}
            >
              <p className="eyebrow">{pad(i + 1)} / {pad(STEPS.length)}</p>
              <p className="mt-2 max-w-xs text-lg text-stonegray">{s.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile / tablet simplified version ───────────────────── */}
      <div className="px-5 pb-20 pt-14 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-md">
          <Reveal>
            <div className="relative aspect-[3/4] shadow-2xl">
              <Image
                src="/images/products/tan-brown/hero.jpg"
                alt="Tan Brown granite slab with deep reddish-brown mineral mosaic"
                fill
                quality={80}
                sizes="(min-width: 640px) 448px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <ol className="mt-12 space-y-10">
            {STEPS.map((s, i) => (
              <li key={s.word}>
                <Reveal delay={i * 60}>
                  <p className="eyebrow">
                    {pad(i + 1)} / {pad(STEPS.length)}
                  </p>
                  <p className="display-1 mt-1 text-[13vw] leading-none text-charcoal/10">
                    {s.word}
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-stonegray">{s.caption}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
