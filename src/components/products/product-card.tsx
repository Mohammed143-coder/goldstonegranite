"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import { productDisplayName } from "@/lib/product-utils";

interface ProductCardProps {
  product: Product;
  /** When provided, renders a compare toggle beneath the card. */
  onCompare?: (slug: string) => void;
  comparing?: boolean;
}

export function ProductCard({
  product,
  onCompare,
  comparing = false,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl",
        "bg-white/80",
        "shadow-sm",
        "ring-1 ring-black/5",
        "transition-shadow duration-500 ease-out",
        "hover:shadow-xl",
        "motion-reduce:transition-none"
      )}
    >
      {/* Product link */}
      <Link
        href={`/products/${product.slug}`}
        data-cursor-label="VIEW STONE"
        aria-label={`View ${product.name} — ${product.colour} ${product.category.toLowerCase()}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={product.images[0]}
            alt={
              product.alt ??
              `${productDisplayName(product)} slab — ${product.colour.toLowerCase()} natural stone at Goldstone Granites, Krishnagiri`
            }
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            quality={70}
            className={cn(
              "object-cover",
              "transition-transform duration-700 ease-out",
              "group-hover:scale-[1.04]",
              "motion-reduce:transition-none",
              "motion-reduce:group-hover:scale-100"
            )}
          />

          {/* Subtle image overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/5"
          />
        </div>

        {/* Content */}
        <div className="px-4 pb-5 pt-4 md:px-5">
          {/* Animated accent line */}
          <span
            aria-hidden="true"
            className={cn(
              "block h-px bg-bronze",
              "w-0",
              "transition-[width] duration-500 ease-out",
              "group-hover:w-10",
              "motion-reduce:transition-none"
            )}
          />

          {/* Product name */}
          <h3
            className={cn(
              "mt-3 text-sm font-bold uppercase",
              "tracking-[0.14em]",
              "text-charcoal",
              "transition-colors duration-300",
              "group-hover:text-bronze"
            )}
          >
            {product.name}
          </h3>

          {/* Colour + category */}
          <p className="mt-1 text-xs text-stonegray">
            {product.colour} <span aria-hidden="true">•</span>{" "}
            {product.category}
          </p>

          {/* Description */}
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stonegray">
            {product.description}
          </p>

          {/* View link */}
          <span
            className={cn(
              "mt-4 inline-flex items-center gap-1.5",
              "text-[11px] font-semibold uppercase",
              "tracking-[0.18em]",
              "text-charcoal"
            )}
          >
            View stone

            <ArrowRight
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5",
                "transition-transform duration-300 ease-out",
                "group-hover:translate-x-1",
                "motion-reduce:transition-none"
              )}
            />
          </span>
        </div>
      </Link>

      {/* Compare */}
      {onCompare && (
        <div className="px-4 pb-4 md:px-5">
          <button
            type="button"
            onClick={() => onCompare(product.slug)}
            aria-pressed={comparing}
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.14em]",
              "transition-colors duration-300",
              "focus-visible:outline-2",
              "focus-visible:outline-offset-4",
              "focus-visible:outline-bronze",
              "motion-reduce:transition-none",
              comparing
                ? "text-bronze"
                : "text-stonegray hover:text-charcoal"
            )}
          >
            {comparing ? "✓ Comparing" : "+ Compare"}
          </button>
        </div>
      )}
    </article>
  );
}