"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { Product } from "@/data/products";

const Lightbox = dynamic(() =>
  import("@/components/shared/lightbox").then((m) => m.Lightbox)
);
import { productDisplayName } from "@/lib/product-utils";
import { cn } from "@/lib/utils";

const LENS_SIZE = 200; // px
const ZOOM = 2; // 2× magnification

interface ProductGalleryProps {
  product: Product;
}

/**
 * Product gallery: large texture view with a desktop cursor-lens (2× zoom,
 * ref-driven — no re-renders on move), thumbnail switching, click / tap to
 * open the shared Lightbox.
 */
export function ProductGallery({ product }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLButtonElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  const images = product.images;
  const active = images[activeIndex] ?? images[0];
  const displayName = productDisplayName(product);
  const alt =
    product.alt ??
    `${displayName} slab — ${product.colour.toLowerCase()} natural stone at Goldstone Granites, Krishnagiri`;

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const container = containerRef.current;
    const lens = lensRef.current;
    if (!container || !lens) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Keep the lens background within the scaled image bounds.
    const maxX = rect.width * ZOOM - LENS_SIZE;
    const maxY = rect.height * ZOOM - LENS_SIZE;
    const bx = Math.min(0, Math.max(-maxX, LENS_SIZE / 2 - x * ZOOM));
    const by = Math.min(0, Math.max(-maxY, LENS_SIZE / 2 - y * ZOOM));

    lens.style.opacity = "1";
    lens.style.backgroundImage = `url("${active}")`;
    lens.style.transform = `translate(${x - LENS_SIZE / 2}px, ${y - LENS_SIZE / 2}px)`;
    lens.style.backgroundPosition = `${bx}px ${by}px`;
  }

  function handleLeave() {
    if (lensRef.current) lensRef.current.style.opacity = "0";
  }

  const lightboxImages = images.map((src, i) => ({
    src,
    alt: `${displayName} — view ${i + 1} of ${images.length} at Goldstone Granites, Krishnagiri`,
  }));

  return (
    <div className="">
      {/* Main texture view — desktop: lens zoom on hover; click / tap: lightbox */}
      <button
        type="button"
        ref={containerRef}
        onClick={() => setLightboxIndex(activeIndex)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor-label="INSPECT"
        aria-label={`Inspect texture — ${product.name}, open the image viewer`}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-line bg-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze border lg:aspect-[16/10]"
      >
        <Image
          key={active}
          src={active}
          alt={alt}
          fill
          sizes="(min-width: 1440px) 1376px, (min-width: 640px) 92vw, calc(100vw - 2.5rem)"
          quality={80}
          className="object-cover animate-in fade-in duration-500"
        />
        {/* Cursor lens — positioned via refs, opacity only, no re-render */}
        <div
          ref={lensRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 hidden rounded-full border border-ivory/60 opacity-0 shadow-[0_18px_50px_rgba(28,28,26,0.35)] transition-opacity duration-200 lg:block"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            backgroundSize: `${ZOOM * 100}% ${ZOOM * 100}%`,
            backgroundRepeat: "no-repeat",
          }}
        />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-ivory/40 bg-charcoal/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
          Inspect texture
        </span>
      </button>

      {/* Thumbnails — only when there is more than one image */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto scrollbar-none ">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1} of ${images.length}: ${product.name} texture`}
              aria-current={i === activeIndex}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
                i === activeIndex
                  ? "border-bronze"
                  : "border-line hover:border-charcoal"
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="64px"
                quality={60}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          label={`${product.name} — image viewer`}
        />
      )}
    </div>
  );
}
