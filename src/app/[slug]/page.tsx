import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { business } from "@/data/business";
import {
  getSiloPageBySlug,
  getSiloProducts,
  siloPages,
} from "@/data/silo-pages";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ProductCard } from "@/components/products/product-card";
import { AboutCta } from "@/components/about/about-cta";
import { StoneLink } from "@/components/shared/stone-button";

export const dynamicParams = false;

export function generateStaticParams() {
  return siloPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSiloPageBySlug(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${page.slug}`,
    ogImage: page.heroImage,
  });
}

export default async function SiloGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSiloPageBySlug(slug);
  if (!page) notFound();

  const matchingProducts = getSiloProducts(page);
  const relatedGuides = siloPages
    .filter((p) => p.slug !== page.slug)
    .slice(4,10);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.intro}
        image={page.heroImage}
        imageAlt={page.heroAlt}
      />

      {/* Key highlights */}
      <section className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeading
            // eyebrow="Overview"
            title="HOW WE HELP YOU CHOOSE."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {page.highlights.map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <div className="border-t border-line pt-6">
                  <p className="eyebrow">{item.label}</p>
                  <p className="mt-3 text-base leading-relaxed text-stonegray">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {page.regions && page.regions.length > 0 && (
            <div className="mt-14 border-t border-line pt-10">
              <p className="eyebrow">Confirmed Service Regions</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {page.regions.map((region) => (
                  <li
                    key={region}
                    className="border border-line bg-ivory px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-stonegray"
                  >
                    {region}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Matching granite varieties */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              // eyebrow="Selected Varieties"
              title="STONES TO EXPLORE."
            />
            <StoneLink href="/products" variant="outline" withArrow>
              Explore Full Collection
            </StoneLink>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {matchingProducts.map((product, i) => (
              <Reveal key={product.slug} delay={i * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom & Enquiry CTA */}
      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Visit or Enquire</p>
            <h2 className="display-2 mt-4 max-w-2xl text-3xl text-charcoal sm:text-4xl">
              Visit {business.legalName} in Krishnagiri.
            </h2>
            <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-stonegray sm:text-base">
              <MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0 text-bronze" />
              <span>{business.address}</span>
            </p>
            <AboutCta className="mt-8" />
          </Reveal>

          <div className="mt-16 border-t border-line pt-10">
            <p className="eyebrow">More Guides</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${g.slug}`}
                    className="link-underline text-sm font-medium text-charcoal hover:text-bronze"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              type: "WebPage",
              title: page.title,
              description: page.metaDescription,
              path: `/${page.slug}`,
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
              { name: page.title, path: `/${page.slug}` },
            ])
          ),
        }}
      />
    </>
  );
}
