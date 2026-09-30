import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import {
  availabilityLabels,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/product-utils";
import {
  breadcrumbJsonLd,
  productJsonLd,
  productMetadata,
} from "@/lib/seo";
import { ProductGallery } from "@/components/product-detail/product-gallery";
import { DetailCta, DetailCtaFooter } from "@/components/product-detail/detail-cta";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return productMetadata(product);
}

/** Short, generic line per application — never a business claim. */
const APPLICATION_LINES: Record<string, string> = {
  Kitchen: "Worktops and splashbacks that handle daily life.",
  Flooring: "Large floors with even tone and polish.",
  Staircase: "Steps and risers with confident grain.",
  "Wall Cladding": "Feature walls with depth and light.",
  Vanity: "Bathrooms with a polished, personal surface.",
  "Commercial Interiors": "Lobbies and counters that carry presence.",
  Exterior: "Facades and outdoor surfaces, weather-hardy.",
  "Feature Surfaces": "Statement pieces — islands, tables, altars.",
};

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  // Split the description: first sentence leads large, the rest follows.
  const dotIndex = product.description.indexOf(". ");
  const lead = dotIndex === -1 ? product.description : product.description.slice(0, dotIndex + 1);
  const rest = dotIndex === -1 ? "" : product.description.slice(dotIndex + 2);

  /* Specification rows — empty optional fields are omitted entirely. */
  const specRows: { label: string; value: ReactNode }[] = [
    { label: "Colour", value: product.colour },
    { label: "Category", value: product.category },
  ];
  if (product.finish?.trim()) {
    specRows.push({ label: "Finish", value: product.finish });
  }
  if (product.origin?.trim()) {
    specRows.push({ label: "Origin", value: product.origin });
  }
  if (product.thickness?.length) {
    specRows.push({ label: "Thickness", value: product.thickness.join(", ") });
  }
  specRows.push({
    label: "Availability",
    value: availabilityLabels[product.availability ?? "enquire"],
  });
  if (product.applications?.length) {
    specRows.push({
      label: "Applications",
      value: (
        <ul className="flex flex-wrap gap-2">
          {product.applications.map((a) => (
            <li
              key={a}
              className="border border-line bg-offwhite px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-stonegray"
            >
              {a}
            </li>
          ))}
        </ul>
      ),
    });
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="sr-only">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/products">Products</Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* ── A) Full-bleed hero ───────────────────────────────────────── */}
      <section className="relative h-[92vh] min-h-[540px] overflow-hidden bg-charcoal">
        <Image
          src={product.images[0]}
          alt={`${product.name} ${product.category.toLowerCase()} slab — ${product.colour.toLowerCase()} natural stone surface`}
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/10"
        />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 sm:pb-16">
            <Reveal>
              <p className="eyebrow-light">
                {product.category} — {product.colour}
              </p>
              <h1 className="display-1 mt-4 text-5xl text-ivory sm:text-7xl lg:text-8xl">
                {product.name}
              </h1>
              <p className="mt-5 max-w-xl text-base text-ivory/75 sm:text-lg">
                Explore the character of this stone.
              </p>
              <DetailCta productName={product.name} className="mt-9" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── B) The stone + C) Gallery ────────────────────────────────── */}
      <section className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">01 — THE STONE</p>
            </div>
            <div>
              <p className="text-2xl font-light leading-snug text-charcoal">
                {lead}
              </p>
              {rest && (
                <p className="mt-6 text-lg leading-relaxed text-stonegray">
                  {rest}
                </p>
              )}
            </div>
          </Reveal>

          <div className="mt-14 sm:mt-20">
            <ProductGallery product={product} />
          </div>
        </div>
      </section>

      {/* ── D) Specification ─────────────────────────────────────────── */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="eyebrow">02 — SPECIFICATION</p>
            <h2 className="display-2 mt-4 text-4xl text-charcoal sm:text-5xl">
              SPECIFICATION.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <dl>
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 border-t border-line py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
                >
                  <dt className="eyebrow pt-1">{row.label}</dt>
                  <dd className="text-base text-charcoal">{row.value}</dd>
                </div>
              ))}
              <div aria-hidden className="border-t border-line" />
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── E) In space ──────────────────────────────────────────────── */}
      {product.applications && product.applications.length > 0 && (
        <section className="bg-charcoal py-16 text-ivory sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow-light">03 — IN SPACE</p>
              <h2 className="display-2 mt-4 text-4xl sm:text-5xl">
                WHERE IT WORKS.
              </h2>
            </Reveal>
            <ul className="mt-12">
              {product.applications.map((app, i) => {
                const line = APPLICATION_LINES[app];
                return (
                  <li key={app} className="border-t border-line-dark py-6 last:border-b">
                    <div className="grid gap-2 sm:grid-cols-[64px_1fr_1.2fr] sm:items-baseline sm:gap-8">
                      <span className="text-xs font-semibold tracking-[0.2em] text-sand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="display-2 text-2xl sm:text-3xl">{app}</h3>
                      {line && (
                        <p className="text-sm leading-relaxed text-ivory/60 sm:text-base">
                          {line}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ── F) Related stones ────────────────────────────────────────── */}
      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <SectionHeading eyebrow="YOU MAY ALSO LIKE" title="YOU MAY ALSO LIKE." />
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── G) Final CTA ─────────────────────────────────────────────── */}
      <DetailCtaFooter productName={product.name} />

      {/* ── Structured data ──────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: product.name, path: `/products/${product.slug}` },
            ])
          ),
        }}
      />
    </>
  );
}
