import type { Metadata } from "next";
import { products } from "@/data/products";
import {
  getAvailableApplications,
  getAvailableColours,
} from "@/lib/product-utils";
import { pageMetadata } from "@/lib/seo";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { FindYourStone } from "@/components/products/find-your-stone";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = pageMetadata({
  title: "The Collection — Granite & Natural Stone",
  description:
    "Explore granite and natural stone by colour, finish and application. Goldstone Granites, Krishnagiri.",
  path: "/products",
});

interface ProductsPageProps {
  searchParams: Promise<{ colour?: string | string[] }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { colour } = await searchParams;
  const colourParam = Array.isArray(colour) ? colour[0] : colour;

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
              description="A granite, marble and natural stone showroom in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu — built around one idea: stone that defines space."
              image="/images/about/arch-01.jpg"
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
      <ProductsExplorer
        initialColour={colourParam}
        colours={colours}
        applications={applications}
      />

      {/* ── Find your stone ──────────────────────────────────────────── */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="NOT SURE WHERE TO START?"
            title="FIND YOUR STONE."
            description="Answer three quick questions — space, colour and feel — and the shortlist below narrows the collection for you."
          />
          <FindYourStone colours={colours} />
        </div>
      </section>
    </>
  );
}
