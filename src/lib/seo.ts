import type { Metadata } from "next";
import { business, siteUrl, SOCIAL_LINKS } from "@/data/business";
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
  const description = `${fullName} slabs at Natural Stones, Krishnagiri, Tamil Nadu. ${product.description.slice(0, 110)}… Enquire for 18mm & 20mm thickness and pricing.`;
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
          alt: `${fullName} slab — Natural Stones, Krishnagiri`,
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

export const SITE_IDS = {
  website: `${siteUrl}/#website`,
  organization: `${siteUrl}/#organization`,
} as const;

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_IDS.website,
    name: business.legalName,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": SITE_IDS.organization },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  const phones = [business.phone, business.secondaryPhone].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Store"],
    "@id": SITE_IDS.organization,
    name: business.legalName,
    description: business.description,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/gold-stone-favicon_io/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/images/hero/home-hero.jpg`,
    ...(business.email ? { email: business.email } : {}),
    ...(phones.length > 0 ? { telephone: phones } : {}),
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
    sameAs: SOCIAL_LINKS.map((s) => s.href),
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

export function webPageJsonLd(options: {
  type?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage";
  title: string;
  description: string;
  path: string;
}) {
  const url = `${siteUrl}${options.path}`;
  return {
    "@context": "https://schema.org",
    "@type": options.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.title,
    description: options.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_IDS.website },
    about: { "@id": SITE_IDS.organization },
  };
}

export function productJsonLd(product: Product) {
  const url = `${siteUrl}/products/${product.slug}`;
  const additionalProperty = [
    ...(product.finish
      ? [
          {
            "@type": "PropertyValue",
            name: "Surface Finish",
            value: product.finish,
          },
        ]
      : []),
    ...(product.origin
      ? [
          {
            "@type": "PropertyValue",
            name: "Origin",
            value: product.origin,
          },
        ]
      : []),
  ];

  // Only factual properties. No price / reviews / ratings — not verified.
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    name: productDisplayName(product),
    description: product.description,
    category: product.category,
    color: product.colour,
    material: product.category === "Granite" ? "Natural Granite" : product.category,
    image: product.images.map((i) => `${siteUrl}${i}`),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    brand: { "@type": "Brand", name: business.legalName },
    ...(business.phone
      ? {
          offers: {
            "@type": "Offer",
            availability:
              product.availability === "available"
                ? "https://schema.org/InStock"
                : "https://schema.org/PreOrder",
            url,
            seller: { "@id": SITE_IDS.organization },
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
