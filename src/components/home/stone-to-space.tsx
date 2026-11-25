"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionHeading } from "@/components/shared/section-heading";

const STEPS = [
  {
    word: "STONE",
    img: "/images/products/black-galaxy/hero.jpg",
    alt: "Black Galaxy granite slab with golden mineral sparkle",
    line: "Every space begins with a slab — grain, depth and sparkle.",
  },
  {
    word: "KITCHEN",
    img: "/images/gallery/kitchen-01.jpg",
    alt: "Kitchen with a polished dark granite countertop and full-height stone backsplash",
    line: "A surface that carries the daily life of a home.",
  },
  {
    word: "STAIRCASE",
    img: "/images/gallery/staircase-01.jpg",
    alt: "Modern staircase with polished natural stone treads against a warm plaster wall",
    line: "Solid, honest steps underfoot.",
  },
  {
    word: "FLOOR",
    img: "/images/gallery/floor-01.jpg",
    alt: "Spacious lobby with polished granite flooring reflecting warm light",
    line: "One tone flowing through every room.",
  },
  {
    word: "WALL",
    img: "/images/gallery/wall-01.jpg",
    alt: "Living room with a natural stone feature wall in warm grey tones",
    line: "The same material, standing tall.",
  },
  {
    word: "SPACE",
    img: "/images/showroom/showroom-01.jpg",
    alt: "Showroom with granite slabs displayed upright under warm spotlights",
    line: "And finally — a space you live in.",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 06 — FROM STONE TO SPACE. Desktop: sticky crossfading stage on the
 * left, six tall steps on the right; ScrollTrigger swaps the active
 * image + step as each step crosses the viewport centre. Mobile:
 * simple stacked cards, no sticky, no JS.
 */
export function StoneToSpace() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const images = imageRefs.current.filter(Boolean) as HTMLDivElement[];
        const steps = stepRefs.current.filter(Boolean) as HTMLDivElement[];

        const setActive = (idx: number) => {
          setActiveIdx(idx);
          images.forEach((img, j) =>
            gsap.to(img, {
              opacity: j === idx ? 1 : 0,
              duration: 0.7,
              ease: "power2.out",
              overwrite: "auto",
            })
          );
          steps.forEach((step, j) =>
            gsap.to(step, {
              opacity: j === idx ? 1 : 0.35,
              duration: 0.5,
              ease: "power2.out",
              overwrite: "auto",
            })
          );
        };

        gsap.set(steps, { opacity: (i: number) => (i === 0 ? 1 : 0.35) });

        steps.forEach((step, i) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top center",
            end: "bottom center",
            onEnter: () => setActive(i),
            onEnterBack: () => setActive(i),
          });
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="06 — APPLICATION"
          title={
            <>
              FROM STONE TO{" "}
              <span className="serif-accent font-medium normal-case">space.</span>
            </>
          }
        />
        <p className="eyebrow-light mt-6 text-[10px] lg:hidden">
          APPLICATION INSPIRATION — IMAGERY SHOWS THE CHARACTER OF THE MATERIAL
          IN USE.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Sticky stage (desktop) ─────────────────────────── */}
          <div className="relative hidden lg:block">
            <div className="relative h-[70vh] overflow-hidden bg-charcoal/50 lg:sticky lg:top-24">
              {STEPS.map((s, i) => (
                <div
                  key={s.word}
                  ref={(el) => {
                    imageRefs.current[i] = el;
                  }}
                  aria-hidden
                  className={`absolute inset-0 ${i === 0 ? "" : "opacity-0"}`}
                >
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    quality={78}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
              <div
                aria-hidden
                className="absolute bottom-0 left-0 flex items-center gap-3 bg-charcoal/70 px-4 py-2.5 backdrop-blur-sm"
              >
                <span className="eyebrow-light text-[10px]">
                  {pad(activeIdx + 1)} / {pad(STEPS.length)}
                </span>
                <span className="display-2 text-sm text-ivory">
                  {STEPS[activeIdx]?.word}
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ivory/50">
              Application inspiration — imagery shows the character of the
              material in use.
            </p>
          </div>

          {/* ── Steps ───────────────────────────────────────────── */}
          <ol className="space-y-14 lg:space-y-0">
            {STEPS.map((s, i) => (
              <li key={s.word}>
                {/* Mobile card */}
                <div className="lg:hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      fill
                      quality={70}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-start gap-5">
                    <span className="display-1 text-3xl text-sand/60">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="display-2 text-2xl text-ivory">{s.word}</h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/60">
                        {s.line}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Desktop tall step */}
                <div
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className="hidden min-h-[45vh] items-center lg:flex"
                >
                  <div className="flex w-full items-start gap-8 xl:gap-12">
                    <span className="display-1 text-5xl text-sand/60">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="display-2 text-3xl text-ivory xl:text-4xl">
                        {s.word}
                      </h3>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60 xl:text-base">
                        {s.line}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
