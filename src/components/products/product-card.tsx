"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  /** When provided, renders a compare toggle beneath the card. */
  onCompare?: (slug: string) => void;
  comparing?: boolean;
}

/**
 * Editorial stone card — image, name, colour, short description.
 * No prices, ratings or stock badges: digital showroom, not a shop grid.
 */
export function ProductCard({
  product,
  onCompare,
  comparing = false,
}: ProductCardProps) {
  return (
    <article className="group">
      <Link
        href={`/products/${product.slug}`}
        data-cursor-label="VIEW STONE"
        aria-label={`View ${product.name} — ${product.colour} ${product.category.toLowerCase()}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={product.images[0]}
            alt={`${product.name} ${product.category.toLowerCase()} slab — ${product.colour.toLowerCase()} natural stone surface`}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            quality={70}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="pt-4">
          <span
            aria-hidden
            className="block h-px w-0 bg-bronze transition-all duration-500 group-hover:w-10"
          />
          <h3 className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-charcoal transition-colors group-hover:text-bronze">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-stonegray">
            {product.colour} • {product.category}
          </p>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stonegray">
            {product.description}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal">
            View stone
            <ArrowRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>

      {onCompare && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCompare(product.slug);
          }}
          aria-pressed={comparing}
          className={cn(
            "mt-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
            comparing
              ? "text-bronze"
              : "text-stonegray hover:text-charcoal"
          )}
        >
          {comparing ? "✓ Comparing" : "+ Compare"}
        </button>
      )}
    </article>
  );
}
