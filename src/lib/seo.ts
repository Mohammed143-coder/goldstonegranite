import type { Metadata } from "next";
import { business, siteUrl } from "@/data/business";
import type { Product } from "@/data/products";
import { productDisplayName } from "@/lib/product-utils";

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
  const fullName = productDisplayName(product);
  const title = `${fullName} in Krishnagiri | ${business.legalName}`;
  const description = `${fullName} slabs at Goldstone Granites, Krishnagiri, Tamil Nadu. ${product.description.slice(0, 110)}… Enquire for 18mm & 20mm thickness and pricing.`;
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
          alt: `${fullName} slab — Goldstone Granites, Krishnagiri`,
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

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.legalName,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Store"],
    name: business.legalName,
    description: business.description,
    url: siteUrl,
    logo: `${siteUrl}/images/gold-stone-favicon_io/android-chrome-512x512.png`,
    image: `${siteUrl}/images/hero/home-hero.jpg`,
    ...(business.email ? { email: business.email } : {}),
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.gstin ? { taxID: business.gstin } : {}),
    ...(business.founder?.name
      ? {
          founder: {
            "@type": "Person",
            name: business.founder.name,
            jobTitle: business.founder.role,
          },
        }
      : {}),
    ...(business.mapsUrl ? { hasMap: business.mapsUrl } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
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
    name: productDisplayName(product),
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
