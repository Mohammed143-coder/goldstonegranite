import type { Metadata } from "next";
import { pageMetadata, organizationJsonLd } from "@/lib/seo";
import { business } from "@/data/business";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { SignatureExperience } from "@/components/home/signature-experience";
import { TextureLens } from "@/components/home/texture-lens";
import { ColourExplorer } from "@/components/home/colour-explorer";
import { HorizontalCollection } from "@/components/home/horizontal-collection";
import { StoneToSpace } from "@/components/home/stone-to-space";
import { FeaturedStones } from "@/components/home/featured-stones";
import { WhyUs } from "@/components/home/why-us";
import { ShowroomSection } from "@/components/home/showroom-section";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = pageMetadata({
  title: "Stone That Makes the Space — Granite & Natural Stone Showroom",
  description: business.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <Hero />
      <Intro />
      <SignatureExperience />
      <TextureLens />
      <ColourExplorer />
      <HorizontalCollection />
      <StoneToSpace />
      <FeaturedStones />
      <WhyUs />
      <ShowroomSection />
      <FinalCta />
    </>
  );
}
