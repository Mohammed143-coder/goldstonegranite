import { StoneLink } from "@/components/shared/stone-button";
import { colourSwatch } from "@/data/products";

const swatchKeys = ["Black", "White", "Grey", "Brown"] as const;

export default function NotFound() {
  return (
    <section
      aria-label="Page not found"
      className="flex min-h-[80vh] flex-col items-center justify-center bg-ivory px-6 py-24 text-center"
    >
      <p className="eyebrow">404 — Page Not Found</p>
      <h1 className="display-1 mt-6 text-5xl text-charcoal sm:text-7xl">
        That stone isn&rsquo;t{" "}
        <span className="serif-accent font-medium normal-case">here.</span>
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-stonegray">
        The page you&rsquo;re looking for has moved, or maybe it never existed.
        The collection, however, is very real.
      </p>

      {/* Decorative swatch divider */}
      <div
        aria-hidden
        className="mt-10 inline-flex items-center gap-2.5 border border-line bg-offwhite px-4 py-3"
      >
        {swatchKeys.map((key) => (
          <span
            key={key}
            className="h-2.5 w-2.5 rounded-full border border-line"
            style={{ backgroundColor: colourSwatch[key] }}
          />
        ))}
      </div>

      <StoneLink href="/products" variant="primary" size="lg" withArrow className="mt-10">
        Explore Collection
      </StoneLink>
    </section>
  );
}
