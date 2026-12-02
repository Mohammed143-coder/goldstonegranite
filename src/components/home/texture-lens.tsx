"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/shared/lightbox";
import { SectionHeading } from "@/components/shared/section-heading";

const LENS_SRC = "/images/products/black-galaxy/closeup.webp";
const LENS_ALT =
  "Black Galaxy granite slab with golden mineral sparkle on a deep black base";

/**
 * 03 — CLOSE UP. Mouse: a circular lens follows the pointer and shows a
 * 2× zoom of the same surface (refs + direct style writes — no state
 * per mousemove). Touch: tap opens the shared fullscreen Lightbox.
 */
export function TextureLens() {
  const stageRef = useRef<HTMLButtonElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  function handlePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse") return;
    const stage = stageRef.current;
    const lens = lensRef.current;
    const zoom = zoomRef.current;
    if (!stage || !lens || !zoom) return;
    const rect = stage.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(e.clientY - rect.top, 0), rect.height);
    lens.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    zoom.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
  }

  return (
    <section aria-label="Inspect the stone surface up close" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          align="center"
          dark
          eyebrow="03 — CLOSE UP"
          title={
            <>
              TOUCH IS{" "}
              <span className="serif-accent font-medium normal-case">believing.</span>
            </>
          }
          description="Polish, grain and sparkle — things a photograph can only suggest. Run your eyes across the surface, the way you would run a hand across it."
        />

        <div className="mx-auto mt-14 max-w-[720px]">
          <button
            ref={stageRef}
            type="button"
            data-cursor-label="INSPECT"
            onPointerMove={handlePointerMove}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
            onPointerLeave={() => setActive(false)}
            onClick={() => setZoomOpen(true)}
            aria-label="Inspect Black Galaxy granite texture — opens fullscreen viewer"
            className="group relative block aspect-square w-full overflow-hidden bg-charcoal/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
          >
            <Image
              src={LENS_SRC}
              alt={LENS_ALT}
              fill
              quality={85}
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Circular zoom lens (mouse pointers only) */}
            <div
              ref={lensRef}
              aria-hidden
              className={`pointer-events-none absolute left-0 top-0 hidden h-[220px] w-[220px] overflow-hidden rounded-full border border-sand/60 shadow-2xl transition-opacity duration-300 md:block ${
                active ? "opacity-100" : "opacity-0"
              }`}
              style={{ transform: "translate3d(-999px, -999px, 0)" }}
            >
              <div
                ref={zoomRef}
                className="h-full w-full"
                style={{
                  backgroundImage: active ? `url(${LENS_SRC})` : undefined,
                  backgroundSize: "200% 200%",
                  backgroundPosition: "50% 50%",
                }}
              />
            </div>

            {/* Hint label — copy switches by pointer type */}
            <span
              aria-hidden
              className={`pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 bg-charcoal/60 px-3 py-1.5 transition-opacity duration-300 ${
                active ? "md:opacity-0" : "opacity-100"
              }`}
            >
              <span className="eyebrow-light hidden text-[10px] pointer-coarse:inline">
                TAP TO ZOOM
              </span>
              <span className="eyebrow-light hidden text-[10px] pointer-fine:inline">
                MOVE TO INSPECT
              </span>
            </span>
          </button>

          <div className="mt-5 flex items-center justify-between border-t border-line-dark pt-4">
            <p className="eyebrow-light">BLACK GALAXY — GRANITE</p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ivory/50">
              2× LENS DETAIL
            </p>
          </div>
        </div>
      </div>

      {zoomOpen && (
        <Lightbox
          images={[
            {
              src: LENS_SRC,
              alt: LENS_ALT,
              caption: "Black Galaxy — granite texture detail",
            },
          ]}
          onClose={() => setZoomOpen(false)}
          label="Stone texture viewer"
        />
      )}
    </section>
  );
}
