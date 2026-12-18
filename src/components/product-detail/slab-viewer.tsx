"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

const Lightbox = dynamic(() =>
  import("@/components/shared/lightbox").then((m) => m.Lightbox)
);

const LENS_SIZE = 200; // px
const ZOOM = 2; // 2× magnification

interface SlabViewerProps {
  images: string[];
  alt: string;
  name: string;
}

/**
 * Uncropped studio-framed slab viewer with ref-driven desktop 2× cursor-lens
 * grain inspection (mapped to actual painted image bounds) and Lightbox fallback.
 */
export function SlabViewer({ images, alt, name }: SlabViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLButtonElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const naturalRef = useRef<{ w: number; h: number } | null>(null);

  const currentSrc = images[activeIndex] ?? images[0];

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const container = containerRef.current;
    const lens = lensRef.current;
    if (!container || !lens) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Compute exact rendered image bounds inside the object-contain container.
    const nat = naturalRef.current;
    let imgW = rect.width;
    let imgH = rect.height;
    let offX = 0;
    let offY = 0;
    if (nat && nat.w > 0 && nat.h > 0) {
      const scale = Math.min(rect.width / nat.w, rect.height / nat.h);
      imgW = nat.w * scale;
      imgH = nat.h * scale;
      offX = (rect.width - imgW) / 2;
      offY = (rect.height - imgH) / 2;
    }

    const ix = x - offX;
    const iy = y - offY;
    if (ix < 0 || ix > imgW || iy < 0 || iy > imgH) {
      lens.style.opacity = "0";
      return;
    }

    const maxX = Math.max(0, imgW * ZOOM - LENS_SIZE);
    const maxY = Math.max(0, imgH * ZOOM - LENS_SIZE);
    const bx = Math.min(0, Math.max(-maxX, LENS_SIZE / 2 - ix * ZOOM));
    const by = Math.min(0, Math.max(-maxY, LENS_SIZE / 2 - iy * ZOOM));

    lens.style.opacity = "1";
    lens.style.backgroundImage = `url("${currentSrc}")`;
    lens.style.backgroundSize = `${imgW * ZOOM}px ${imgH * ZOOM}px`;
    lens.style.transform = `translate(${x - LENS_SIZE / 2}px, ${y - LENS_SIZE / 2}px)`;
    lens.style.backgroundPosition = `${bx}px ${by}px`;
  }

  function handleLeave() {
    if (lensRef.current) lensRef.current.style.opacity = "0";
  }

  const lightboxImages = images.map((src, i) => ({
    src,
    alt:
      images.length > 1
        ? `${name} — view ${i + 1} of ${images.length}`
        : alt,
  }));

  return (
    <div className="w-full">
      <button
        type="button"
        ref={containerRef}
        onClick={() => setLightboxIndex(activeIndex)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor-label="INSPECT"
        aria-label={`Inspect mineral grain — ${name}, click to open full view`}
        className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-line bg-[#F7F6F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      >
        <Image
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 560px"
          onLoad={(e) => {
            naturalRef.current = {
              w: e.currentTarget.naturalWidth,
              h: e.currentTarget.naturalHeight,
            };
          }}
          className="object-contain object-center"
        />

        {/* Desktop 2× cursor-tracking lens (ref-driven — zero re-renders on move) */}
        <div
          ref={lensRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 hidden rounded-full border border-ivory/60 opacity-0 shadow-[0_18px_50px_rgba(28,28,26,0.35)] transition-opacity duration-200 lg:block"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            backgroundRepeat: "no-repeat",
          }}
        />

        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-ivory/35 bg-charcoal/65 px-3 py-1.5 text-[10px] font-medium tracking-[0.12em] text-ivory backdrop-blur-sm">
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden lg:inline">Hover to inspect mineral grain</span>
          <span className="lg:hidden">Tap to inspect grain</span>
        </span>
      </button>

      {images.length > 1 && (
        <div
          role="group"
          aria-label={`${name} slab views`}
          className="mt-3 flex flex-wrap gap-2.5"
        >
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                naturalRef.current = null;
                setActiveIndex(idx);
              }}
              aria-label={`View ${name} image ${idx + 1}`}
              aria-pressed={activeIndex === idx}
              className={cn(
                "relative h-16 w-16 overflow-hidden border bg-[#F7F6F3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
                activeIndex === idx
                  ? "border-bronze ring-1 ring-bronze"
                  : "border-line opacity-75 hover:opacity-100"
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="64px"
                className="object-contain object-center"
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
          label={`${name} — image viewer`}
        />
      )}
    </div>
  );
}
