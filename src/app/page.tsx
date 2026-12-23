import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { business } from "@/data/business";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { ProductRangeSection } from "@/components/home/product-range-section";
// import { TextureLens } from "@/components/home/texture-lens";
// import { ColourExplorer } from "@/components/home/colour-explorer";
// import { HorizontalCollection } from "@/components/home/horizontal-collection";
import { StoneToSpace } from "@/components/home/stone-to-space";
import { FeaturedStones } from "@/components/home/featured-stones";
import { WhyUs } from "@/components/home/why-us";
import { ShowroomSection } from "@/components/home/showroom-section";
import { AboutFounder } from "@/components/home/about-founder";
import { HowWeWork } from "@/components/home/how-we-work";
import { Testimonials } from "@/components/home/testimonials";
import { FaqSection } from "@/components/home/faq-section";
// import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = pageMetadata({
  title: "Stone That Defines Space — Granite & Natural Stone Showroom",
  description: business.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              type: "WebPage",
              title: `${business.legalName} — Stone That Defines Space`,
              description: business.description,
              path: "/",
            })
          ),
        }}
      />
      {/* 1. Attract & Immerse */}
      <Hero />
      <Intro />
      <ProductRangeSection />
      {/* <TextureLens /> */}

      {/* 2. Discover Our Products */}
      {/* <ColourExplorer /> */}
      {/* <HorizontalCollection /> */}
      <FeaturedStones />
      <StoneToSpace />

      {/* 3. Build Trust & Showroom */}
      <ShowroomSection />
      <Testimonials />
      

      {/* 4. Why Us & Founder Story */}
      <WhyUs />
      <AboutFounder />

      {/* 5. How We Work (5-Step Journey) */}
      <HowWeWork />

      {/* 6. FAQ & Final Conversion */}
      <FaqSection />
      {/* <FinalCta /> */}
    </>
  );
}
