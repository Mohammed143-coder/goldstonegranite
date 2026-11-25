import { Reveal } from "@/components/shared/reveal";

/**
 * 01 — THE MATERIAL. Editorial two-column introduction.
 * Server component; entrances via <Reveal>.
 */
export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[240px_1fr] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-32">
          <h2 id="intro-heading" className="eyebrow">
            01 — THE MATERIAL
          </h2>
        </Reveal>

        <div>
          <Reveal>
            <span aria-hidden className="mb-8 block h-px w-16 bg-bronze" />
            <p className="max-w-3xl text-2xl font-light leading-snug text-charcoal sm:text-4xl">
              Granite is not a finish. It is a material with{" "}
              <span className="serif-accent font-medium">grain</span>, depth and{" "}
              <span className="serif-accent font-medium">character</span> — every
              slab carries its own pattern of minerals, veins and sparkle.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-stonegray sm:text-lg">
              Goldstone Granites selects and supplies granite for homes, interiors
              and projects in and around Krishnagiri. Choose by colour, by
              application, or simply by how a surface behaves in the light —
              every stone is picked slab by slab, so what you choose is what
              arrives at your site.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
