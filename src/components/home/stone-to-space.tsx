import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    word: "STONE",
    img: "/images/gallery/stone-gallery.avif",
    alt: "Black Galaxy granite slab with golden mineral sparkle",
    line: "Every space begins with a slab — grain, depth and sparkle.",
    aspect: "aspect-[4/5]",
  },
  {
    word: "KITCHEN",
    img: "/images/gallery/kitchen-02.jpg",
    alt: "Kitchen with a polished dark granite countertop and full-height stone backsplash",
    line: "A surface that carries the daily life of a home.",
    aspect: "aspect-[4/3]",
  },
  {
    word: "STAIRCASE",
    img: "/images/gallery/staircase-01.jpg",
    alt: "Modern staircase with polished natural stone treads against a warm plaster wall",
    line: "Solid, honest steps underfoot.",
    aspect: "aspect-[3/4]",
  },
  {
    word: "FLOOR",
    img: "/images/gallery/floor-01.jpg",
    alt: "Spacious lobby with polished granite flooring reflecting warm light",
    line: "One tone flowing through every room.",
    aspect: "aspect-square",
  },
  {
    word: "WALL",
    img: "/images/gallery/granite-wall-gallery.avif",
    alt: "Living room with a natural stone feature wall in warm grey tones",
    line: "The same material, standing tall.",
    aspect: "aspect-[5/4]",
  },
  {
    word: "SPACE",
    img: "/images/gallery/granite-living-area.avif",
    alt: "Showroom with granite slabs displayed upright under warm spotlights",
    line: "And finally — a space you live in.",
    aspect: "aspect-[4/5]",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 04 — APPLICATION (FROM STONE TO SPACE).
 * Pure Server Component masonry grid with CSS-only bottom-to-up hover overlay.
 */
export function StoneToSpace() {
  return (
    <section id="gallery" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="04 — APPLICATION"
          title={
            <>
              FROM STONE TO{" "}
              <span className="serif-accent font-medium normal-case">space.</span>
            </>
          }
        />

        {/* Masonry layout */}
        <div className="mt-14 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {STEPS.map((s, i) => (
            <figure
              key={s.word}
              tabIndex={0}
              className={cn(
                "group relative w-full break-inside-avoid overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sand",
                s.aspect
              )}
            >
              <Image
                src={s.img}
                alt={s.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Mobile / touch always-visible caption */}
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/55 to-transparent px-5 pb-5 pt-14 lg:hidden">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-sand">
                  {pad(i + 1)}
                </p>
                <p className="display-2 mt-1 text-2xl text-ivory">{s.word}</p>
                <p className="mt-1 text-xs leading-relaxed text-ivory/80">
                  {s.line}
                </p>
              </figcaption>

              {/* Desktop bottom-to-up hover / focus overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden translate-y-full flex-col justify-end bg-gradient-to-t from-charcoal/95 via-charcoal/80 to-charcoal/25 p-6 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 lg:flex"
              >
                <p className="text-xs font-semibold tracking-[0.22em] text-sand">
                  {pad(i + 1)}
                </p>
                <h3 className="display-2 mt-2 text-3xl text-ivory xl:text-4xl">
                  {s.word}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/85">
                  {s.line}
                </p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
