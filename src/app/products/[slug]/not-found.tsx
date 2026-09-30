import { StoneLink } from "@/components/shared/stone-button";

export default function ProductNotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory px-5 py-24 text-center sm:px-8">
      <p className="eyebrow">404 — STONE NOT FOUND</p>
      <h1 className="display-2 mt-4 text-4xl text-charcoal sm:text-6xl">
        THAT STONE ISN&apos;T HERE.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-stonegray sm:text-base">
        The stone you&apos;re looking for may have moved or doesn&apos;t exist.
      </p>
      <StoneLink href="/products" variant="primary" size="lg" withArrow className="mt-10">
        Explore Collection
      </StoneLink>
    </section>
  );
}
