import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { galleryItems, galleryCategories } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const metadata: Metadata = pageMetadata({
  title: "Stone in Space — Application Inspiration",
  description:
    "How granite and natural stone look in real spaces — kitchens, staircases, floors, walls and commercial spaces. Application inspiration from Perfect Stones.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      {/* Hero band */}
      <section
        aria-label="Gallery introduction"
        className="bg-charcoal px-5 pb-16 pt-36 text-ivory sm:px-8"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow-light">Our Gallery</p>
          <h1 className="display-1 mt-5 text-5xl sm:text-7xl">
            Stone in{" "}
            <span className="serif-accent font-medium normal-case">space.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            What can these materials look like in real spaces? Application
            inspiration — kitchens, staircases, floors, walls and more.
          </p>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-ivory/50">
            Reference imagery for material character and application. Not to be
            read as completed Perfect Stones projects unless stated.
          </p>
        </div>
      </section>

      <GalleryGrid items={galleryItems} categories={galleryCategories} />
    </>
  );
}
