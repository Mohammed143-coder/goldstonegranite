"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  onClose: () => void;
  label?: string;
}

/**
 * Premium fullscreen lightbox: keyboard arrows, Escape, touch swipe,
 * focus management and body scroll lock while open.
 */
export function Lightbox({
  images,
  initialIndex = 0,
  onClose,
  label = "Image viewer",
}: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % images.length),
    [images.length]
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, next, prev]);

  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col bg-charcoal/95 backdrop-blur-sm animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (dx < -50) next();
        else if (dx > 50) prev();
        touchStartX.current = null;
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 sm:px-8">
        <p className="eyebrow-light">
          {index + 1} / {images.length}
        </p>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close viewer"
          className="rounded-full border border-ivory/25 p-2.5 text-ivory transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-20">
        {images.length > 1 && (
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-ivory/25 p-3 text-ivory transition-colors hover:bg-ivory hover:text-charcoal sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        <div className="relative h-full w-full">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="100vw"
            className="object-contain animate-in fade-in duration-300"
            quality={90}
            priority={index === initialIndex}
          />
        </div>
        {images.length > 1 && (
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-ivory/25 p-3 text-ivory transition-colors hover:bg-ivory hover:text-charcoal sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      {current.caption && (
        <p className="px-6 pb-4 text-center text-sm text-ivory/70">
          {current.caption}
        </p>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-5 scrollbar-none">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1}: ${img.alt}`}
              aria-current={i === index}
              className={cn(
                "relative h-14 w-14 shrink-0 overflow-hidden border transition-all sm:h-16 sm:w-16",
                i === index
                  ? "border-bronze opacity-100"
                  : "border-transparent opacity-45 hover:opacity-80"
              )}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
