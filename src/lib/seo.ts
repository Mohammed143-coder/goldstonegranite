import type { Metadata } from "next";
import { business, siteUrl } from "@/data/business";
import type { Product } from "@/data/products";

export function pageMetadata(options: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const url = `${siteUrl}${options.path}`;
  const ogImage = options.ogImage ?? "/images/hero/home-hero.jpg";
  return {
    title: options.title,
    description: options.description,
    alternates: { canonical: url },
    openGraph: {
      title: options.title,
      description: options.description,
      url,
      siteName: business.legalName,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1536, height: 768, alt: options.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [ogImage],
    },
  };
}

export function productMetadata(product: Product): Metadata {
  const title = `${product.name} Granite | ${business.legalName}`;
  const description = `${product.name} granite at Goldstone Granites, Krishnagiri. ${product.description.slice(0, 120)}… Enquire about availability and pricing.`;
  const url = `${siteUrl}/products/${product.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: business.legalName,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: product.images[0],
          width: 1024,
          height: 1024,
          alt: `${product.name} granite slab texture`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.images[0]],
    },
  };
}

/* --------------------------------- JSON-LD --------------------------------- */

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.legalName,
    description: business.description,
    url: siteUrl,
    ...(business.email ? { email: business.email } : {}),
    ...(business.phone ? { telephone: business.phone } : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: business.state,
      addressCountry: "IN",
    },
    areaServed: business.serviceArea,
  };
}

export function productJsonLd(product: Product) {
  // Only factual properties. No price / offers / reviews / ratings — not verified.
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} Granite`,
    description: product.description,
    category: product.category,
    image: product.images.map((i) => `${siteUrl}${i}`),
    ...(product.sku ? { sku: product.sku } : {}),
    brand: { "@type": "Brand", name: business.legalName },
    ...(business.phone
      ? {
          offers: {
            "@type": "Offer",
            availability:
              product.availability === "available"
                ? "https://schema.org/InStock"
                : "https://schema.org/PreOrder",
            url: `${siteUrl}/products/${product.slug}`,
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
