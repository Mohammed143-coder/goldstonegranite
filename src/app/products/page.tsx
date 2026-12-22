import type { Metadata } from "next";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import {
  getAvailableApplications,
  getAvailableColours,
} from "@/lib/product-utils";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { ProductsExplorer } from "@/components/products/products-explorer";
// import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/layout/page-hero";

const FindYourStone = dynamic(() =>
  import("@/components/products/find-your-stone").then((m) => m.FindYourStone)
);

export const metadata: Metadata = pageMetadata({
  title: "The Collection — Granite & Natural Stone",
  description:
    "Explore granite and natural stone by colour, finish and application. Natural Stones, Krishnagiri.",
  path: "/products",
});

export default function ProductsPage() {
  const colours = getAvailableColours();
  const applications = getAvailableApplications();

  return (
    <>
      {/* ── Server hero band ─────────────────────────────────────────── */}
      <PageHero
              eyebrow="Our Collection"
              title={
                <>
                  Our Best
                  <br />
                  Collections.
                </>
              }
              description="A top quality granites, marbles and natural stones showroom in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu — built around one idea, stone that defines space."
              image="/images/gallery/stone-gallery.avif"
              imageAlt="Natural stone wall with dramatic raking light"
            />
      
      {/* <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-36 sm:px-8">
          <p className="eyebrow-light">GRANITE &amp; NATURAL STONE</p>
          <h1 className="display-1 mt-4 text-5xl sm:text-7xl">
            THE COLLECTION.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            Explore granite and natural stone by colour, finish and
            application.
          </p>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">
            {products.length} stones • {colours.length} colour families
          </p>
        </div>
      </section> */}

      {/* ── Client explorer (search / filters / comparison) ──────────── */}
      <Suspense fallback={<div className="min-h-[600px]" />}>
        <ProductsExplorer
          colours={colours}
          applications={applications}
        />
      </Suspense>

      {/* ── Find your stone ──────────────────────────────────────────── */}
      {/* <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="NOT SURE WHERE TO START?"
            title="FIND YOUR STONE."
            description="Answer three quick questions — space, colour and feel — and the shortlist below narrows the collection for you."
          />
          <FindYourStone colours={colours} />
        </div>
      </section> */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              type: "CollectionPage",
              title: "The Collection — Granite & Natural Stone",
              description:
                "Explore granite and natural stone by colour, finish and application. Natural Stones, Krishnagiri.",
              path: "/products",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
            ])
          ),
        }}
      />
    </>
  );
}
