"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getProductBySlug } from "@/lib/product-utils";
import { gsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/shared/section-heading";

const TOP_SELLING_SPEC: {
  key: string;
  slug: string;
  name?: string;
  image?: string;
}[] = [
  { key: "black-galaxy", slug: "black-galaxy" },
  { key: "black-pearl", slug: "black-pearl" },
  { key: "steel-grey", slug: "steel-grey" },
  { key: "moon-white", slug: "moon-white" },
  { key: "indian-juparana", slug: "indian-juparana" },
  { key: "tan-brown-lapotra", slug: "tan-brown-lapotra" },
  { key: "kota-stone", slug: "kota-stone" },
  { key: "star-white", slug: "star-white" },
];

const items = TOP_SELLING_SPEC.flatMap((spec) => {
  const product = getProductBySlug(spec.slug);
  if (!product) return [];
  return [
    {
      key: spec.key,
      product: {
        ...product,
        name: spec.name ?? product.name,
        images: spec.image ? [spec.image] : product.images,
      },
    },
  ];
});

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 05 — THE COLLECTION. Desktop: pinned horizontal strip driven by a
 * scrubbed timeline (transform only) with a progress hairline.
 * Mobile: native snap-x scroll strip — no pinning, no fake scroll.
 */
export function HorizontalCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        if (!track) return;

        const distance = () =>
          Math.max(track.scrollWidth - window.innerWidth, 0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: () => -distance(), duration: 1 }, 0).to(
          progressRef.current,
          { scaleX: 1, duration: 1 },
          0
        );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionHeading
          eyebrow="05 — TOP DEMAND"
          title="TOP SElling GRANITES."
          description="Most requested slabs for kitchens, flooring, and commercial spaces — walk the strip."
        />
      </div>

      {/* ── Desktop pinned strip ─────────────────────────────────── */}
      <div ref={pinRef} className="relative hidden h-screen overflow-hidden lg:block">
        <div
          ref={trackRef}
          className="flex h-full items-center gap-6 px-8 will-change-transform"
        >
          {/* Intro card */}
          <div className="flex h-[68vh] w-[36vw] shrink-0 flex-col justify-between bg-charcoal p-10">
            <p className="eyebrow-light">SLABS ON THE FLOOR</p>
            <div>
              <p className="display-1 text-[7vw] leading-none text-ivory">
                {pad(items.length)}
              </p>
              <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-ivory/60">
                Walk the strip — every slab opens its own page.
              </p>
            </div>
          </div>

          {items.map(({ key, product }, i) => (
            <CollectionPanel
              key={key}
              product={product}
              index={i + 1}
              className="h-[68vh] w-[42vw]"
              sizes="(min-width: 1024px) 42vw, 78vw"
            />
          ))}
        </div>

        {/* Progress hairline */}
        <div aria-hidden className="absolute inset-x-8 bottom-8 h-px bg-line">
          <div
            ref={progressRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-bronze"
          />
        </div>
      </div>

      {/* ── Mobile snap strip ────────────────────────────────────── */}
      <div className="pb-20 pt-12 lg:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scrollbar-none sm:px-8">
          <div className="flex h-[60vh] w-[70vw] shrink-0 snap-center flex-col justify-between bg-charcoal p-8">
            <p className="eyebrow-light">SLABS ON THE FLOOR</p>
            <div>
              <p className="display-1 text-7xl leading-none text-ivory">
                {pad(items.length)}
              </p>
              <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-ivory/60">
                Swipe — every slab opens its own page.
              </p>
            </div>
          </div>
          {items.map(({ key, product }, i) => (
            <CollectionPanel
              key={key}
              product={product}
              index={i + 1}
              className="h-[60vh] w-[78vw] snap-center"
              sizes="(min-width: 1024px) 42vw, 78vw"
            />
          ))}
        </div>
        <p className="eyebrow mt-6 px-5 text-[10px] sm:px-8">SWIPE →</p>
      </div>
    </section>
  );
}

/* ─────────────────────────── Panel ─────────────────────────── */

function CollectionPanel({
  product,
  index,
  className,
  sizes,
}: {
  product: Product;
  index: number;
  className: string;
  sizes: string;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`View ${product.name} granite`}
      data-cursor-label="VIEW STONE"
      className={`group relative block shrink-0 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze ${className}`}
    >
      <Image
        src={product.images[0]}
        alt={`${product.name} — ${product.colour.toLowerCase()} granite slab texture`}
        fill
        quality={70}
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-charcoal/5"
      />
      <span aria-hidden className="eyebrow-light absolute left-6 top-6">
        {pad(index)}
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
        <div>
          <p className="eyebrow-light">
            {product.colour} • {product.category}
          </p>
          <p className="display-2 mt-2 text-3xl text-ivory sm:text-4xl">
            {product.name}
          </p>
        </div>
        <span className="link-underline hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.28em] text-sand sm:block">
          VIEW STONE →
        </span>
      </div>
    </Link>
  );
}
