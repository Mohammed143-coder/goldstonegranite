import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@/data/business";
import { products } from "@/data/products";
import {
  getProductBySlug,
  getProductSpecifications,
  getRelatedProducts,
  productDisplayName,
} from "@/lib/product-utils";
import {
  breadcrumbJsonLd,
  productJsonLd,
  productMetadata,
} from "@/lib/seo";
import { DetailCta } from "@/components/product-detail/detail-cta";
import { SlabViewer } from "@/components/product-detail/slab-viewer";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/section-heading";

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

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const fullName = productDisplayName(product);
  const specRows = getProductSpecifications(product);
  const related = getRelatedProducts(product, 4);
  const primaryAlt =
    product.alt ??
    `${fullName} polished slab — ${product.colour.toLowerCase()} natural stone at ${business.legalName}, Krishnagiri`;

  const faqs = [
    {
      q: `What slab thicknesses and sizes are available for ${fullName}?`,
      a: `${fullName} is stocked in gangsaw slabs (280 × 180 cm & up in 20 mm and 30 mm), cutter slabs (180 × 60 cm & up in 16 mm, 18 mm, 20 mm, and 30 mm), calibrated tiles, and custom countertops.`,
    },
    {
      q: `Can I inspect ${fullName} slabs before dispatch from Krishnagiri?`,
      a: `Yes. Buyers, architects, and contractors can inspect full slab lots in person at our Jagadevipalayam, Bargur, Krishnagiri yard or request a live WhatsApp video walkthrough before loading.`,
    },
    // {
    //   q: `Which surface finishes can be supplied for ${fullName}?`,
    //   a: `Depending on your application, we supply ${fullName} in polished, honed, leathered, bush-hammered, lapotra, flamed, and shotblasted finishes.`,
    // },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      {/* ── Top editorial header + 2-column showcase ───────────────── */}
      <section className="mx-auto max-w-[90vw] bg-offwhite pb-16 pt-24 sm:pb-24 sm:pt-28">
        <div className="mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-stonegray">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-charcoal">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/products/"
                  className="transition-colors hover:text-charcoal"
                >
                  Collection
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-charcoal">
                {fullName}
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 text-center text-3xl font-light tracking-[0.06em] text-charcoal sm:mt-8 sm:text-4xl lg:text-5xl">
            {fullName}
          </h1>

          {/* Side-by-side square slab + 7-row specification table */}
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
            <SlabViewer
              images={product.images}
              alt={primaryAlt}
              name={fullName}
            />

            <div>
              <table className="w-full border-collapse text-left">
                <tbody className="divide-y divide-line border-b border-t border-line">
                  {specRows.map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="w-36 py-4 pr-4 align-top text-sm font-medium text-charcoal sm:w-44 sm:text-base"
                      >
                        {row.label}
                      </th>
                      <td className="whitespace-pre-line py-4 align-top text-sm leading-relaxed text-stonegray sm:text-base">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Original two-button CTA pair */}
              <DetailCta productName={product.name} className="pt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stone Overview & Applications ──────────────────────────── */}
      <section className="border-t border-line bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl grid gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="display-2 mt-3 text-2xl text-charcoal sm:text-3xl">
              About {fullName}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stonegray sm:text-base">
              {product.description}
            </p>
          </div>

          {product.applications && product.applications.length > 0 && (
            <div>
              <p className="eyebrow">Recommended Applications</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-medium text-charcoal"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Stone-Specific FAQs ────────────────────────────────────── */}
      <section className="border-t border-line bg-offwhite py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow">Buying Guide</p>
          <h2 className="display-2 mt-3 text-2xl text-charcoal sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <dl className="mt-8 divide-y divide-line border-b border-t border-line">
            {faqs.map((item) => (
              <div key={item.q} className="py-5">
                <dt className="text-base font-medium text-charcoal">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-stonegray sm:text-base">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Related Granites ───────────────────────────────────────── */}
      <section className="border-t border-line bg-ivory py-16 sm:py-24">
        <div className="mx-auto px-5 sm:px-8">
          <SectionHeading
            // eyebrow="RELATED STONES"
            title="YOU MAY ALSO LIKE."
          />
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Structured data ────────────────────────────────────────── */}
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
              { name: "Collection", path: "/products/" },
              { name: fullName, path: `/products/${product.slug}/` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
