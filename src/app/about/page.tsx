import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ParallaxImage } from "@/components/about/parallax-image";
import { AboutCta } from "@/components/about/about-cta";
import { Reveal } from "@/components/shared/reveal";
import { StoneLink } from "@/components/shared/stone-button";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/data/business";

export const metadata: Metadata = pageMetadata({
  title: "The People Behind the Stone",
  description:
    "Who Perfect Stones are — a granite and natural stone showroom in Krishnagiri–Shoolagiri, Tamil Nadu.",
  path: "/about",
});

const processSteps = [
  {
    index: "01",
    word: "Discover",
    line: "You arrive with a space, an idea or a plan.",
  },
  {
    index: "02",
    word: "Grow",
    line: "We shortlist stones that fit the light, use and mood of that space.",
  },
  {
    index: "03",
    word: "Select",
    line: "You compare full slabs side by side under real light.",
  },
  {
    index: "04",
    word: "Serve",
    line: "Careful handling, loading and support to your site.",
  },
  {
    index: "05",
    word: "Today",
    line: "The relationship continues — revisit anytime, for the next space.",
  },
];

const values = [
  {
    index: "01",
    word: "Honesty",
    line: "What you see is what ships. No staged photos, no inflated claims.",
  },
  {
    index: "02",
    word: "Material First",
    line: "We talk about grain and finish before we talk price.",
  },
  {
    index: "03",
    word: "Patience",
    line: "Choosing stone deserves time. Ours, as much as yours.",
  },
  {
    index: "04",
    word: "Local Roots",
    line: "Krishnagiri is granite country. We are proud to call it home.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1 — Hero */}
      <PageHero
        eyebrow="About Perfect Stones"
        title={
          <>
            The people behind
            <br />
            the stone.
          </>
        }
        description="A granite and natural stone showroom in the Krishnagiri–Shoolagiri region of Tamil Nadu — built around one idea: stone that makes the space."
        image="/images/about/arch-01.jpg"
        imageAlt="Natural stone wall with dramatic raking light"
      />

      {/* 2 — Who we are */}
      <section
        aria-labelledby="who-we-are"
        className="bg-offwhite py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">01 — Who We Are</p>
            <h2
              id="who-we-are"
              className="display-2 mt-5 text-3xl text-charcoal sm:text-4xl"
            >
              A showroom, not a{" "}
              <span className="serif-accent font-medium normal-case">
                catalogue.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-6 text-lg leading-relaxed text-stonegray">
              <p>
                Perfect Stones is a granite and natural stone showroom serving
                homes, interiors and projects in the {business.region} region
                of {business.state}, near the Bengaluru route. We keep a
                curated range of granite slabs in stock — chosen by colour,
                grain and finish rather than by volume.
              </p>
              <p>
                This is a showroom, not a catalogue. Every slab on our racks is
                seen in person before it reaches the yard, and every stone we
                recommend is one you can stand in front of. Photographs flatten
                stone — light, movement and depth only read at full size.
              </p>
              <p>
                Whether you are choosing one kitchen counter or specifying an
                entire floor, the approach stays the same: walk the yard,
                compare full slabs under real light, and take the time to
                decide well.
              </p>
            </div>
            <blockquote className="mt-10 border-l border-bronze pl-6">
              <p className="display-2 text-2xl text-charcoal sm:text-3xl">
                “See it. Touch it.{" "}
                <span className="serif-accent font-medium normal-case">
                  then decide.”
                </span>
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 3 — Our approach */}
      <section
        aria-labelledby="our-approach"
        className="bg-ivory py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">02 — Our Approach</p>
            <h2
              id="our-approach"
              className="display-2 mt-5 text-3xl text-charcoal sm:text-4xl"
            >
              From yard to{" "}
              <span className="serif-accent font-medium normal-case">
                your space.
              </span>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
            {processSteps.map((step, i) => (
              <Reveal
                key={step.index}
                delay={i * 90}
                as="li"
                className="relative"
              >
                {i < processSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[calc(100%+0.5rem)] top-6 hidden h-px w-7 bg-line lg:block"
                  />
                )}
                <p aria-hidden className="display-1 text-5xl text-sand">
                  {step.index}
                </p>
                <h3 className="mt-5 text-sm font-bold uppercase tracking-[0.22em] text-charcoal">
                  {step.word}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-stonegray">
                  {step.line}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 — Stone selection */}
      <section
        aria-labelledby="stone-selection"
        className="relative overflow-hidden bg-charcoal py-20 text-ivory grain sm:py-28"
      >
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow-light">03 — Selection</p>
            <h2
              id="stone-selection"
              className="display-2 mt-5 text-3xl sm:text-4xl"
            >
              Chosen slab{" "}
              <span className="serif-accent font-medium normal-case">
                by slab.
              </span>
            </h2>
            <div className="mt-8 space-y-6 leading-relaxed text-ivory/70">
              <p>
                Stones are chosen by eye — for grain, tone and polish. Two
                blocks of the same name can behave like different materials, so
                each slab is inspected under daylight before it earns its place
                on the rack.
              </p>
              <p>
                We would rather stock fewer stones and stand behind every one
                of them. If a batch does not meet the mark, it does not reach
                the yard. That is the whole method — fewer stones, chosen well.
              </p>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <ParallaxImage
              src="/images/about/craft-01.jpg"
              alt="Stacked polished granite slab edges"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </Reveal>
        </div>
      </section>

      {/* 5 — Values */}
      <section
        aria-labelledby="values"
        className="bg-offwhite py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">04 — Values</p>
            <h2
              id="values"
              className="display-2 mt-5 text-3xl text-charcoal sm:text-4xl"
            >
              What we{" "}
              <span className="serif-accent font-medium normal-case">
                stand on.
              </span>
            </h2>
          </Reveal>
          <div className="mt-14">
            {values.map((value, i) => (
              <Reveal
                key={value.index}
                delay={i * 90}
                className={`border-t border-line py-8 ${
                  i === values.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="grid gap-4 sm:grid-cols-[5rem_13rem_1fr] sm:items-baseline sm:gap-8">
                  <p
                    aria-hidden
                    className="display-1 text-2xl text-sand sm:text-3xl"
                  >
                    {value.index}
                  </p>
                  <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-charcoal">
                    {value.word}
                  </h3>
                  <p className="leading-relaxed text-stonegray">
                    {value.line}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Location + showroom */}
      <section
        aria-labelledby="location"
        className="bg-ivory py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">05 — Visit</p>
            <h2
              id="location"
              className="display-2 mt-5 text-3xl text-charcoal sm:text-4xl"
            >
              Find us in{" "}
              <span className="serif-accent font-medium normal-case">
                granite country.
              </span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-stonegray">
              Perfect Stones serves {business.serviceArea[0]},{" "}
              {business.serviceArea[1]} and nearby regions of {business.state}.
              The showroom and yard are set up for full-slab viewing — walk in,
              compare, choose.
            </p>
            <div className="mt-8">
              <p className="eyebrow">Service Area</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {business.serviceArea.map((area) => (
                  <li
                    key={area}
                    className="border border-line bg-offwhite px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-stonegray"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <AboutCta className="mt-10" />
          </Reveal>
          <Reveal delay={140}>
            <ParallaxImage
              src="/images/showroom/yard-01.jpg"
              alt="Rows of granite slabs standing on racks in the Perfect Stones yard"
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </div>
      </section>

      {/* 7 — CTA band */}
      <section
        aria-labelledby="walk-the-yard"
        className="relative overflow-hidden bg-charcoal py-24 text-center text-ivory grain"
      >
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <h2
              id="walk-the-yard"
              className="display-1 text-4xl sm:text-6xl"
            >
              Come walk{" "}
              <span className="serif-accent font-medium normal-case">
                the yard.
              </span>
            </h2>
            <p className="serif-accent mt-5 text-2xl text-sand sm:text-3xl">
              {business.tagline}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <StoneLink href="/products" variant="bronze" size="lg" withArrow>
                Explore the Collection
              </StoneLink>
              <StoneLink href="/contact" variant="light" size="lg">
                Contact Us
              </StoneLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
