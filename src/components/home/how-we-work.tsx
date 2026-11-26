import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const STEPS = [
  {
    step: "01",
    title: "Share Your Space",
    detail:
      "Tell us where the stone goes — kitchen, floor, staircase, or commercial project — and your rough measurements.",
  },
  {
    step: "02",
    title: "Shortlist Tones",
    detail:
      "We narrow down granite colours, patterns, and finishes that fit your light, usage, and budget.",
  },
  {
    step: "03",
    title: "Walk the Yard",
    detail:
      "Inspect full slabs standing side by side at our Krishnagiri showroom so there are no surprises.",
  },
  {
    step: "04",
    title: "Careful Dispatch",
    detail:
      "Matching lots are selected, carefully loaded, and coordinated for delivery to your site.",
  },
  {
    step: "05",
    title: "Lasting Care",
    detail:
      "Ongoing guidance on sealing, upkeep, and additional slabs whenever your next project begins.",
  },
] as const;

/**
 * Home — 5-step process section ("How We Work").
 * Server component; zero extra client JS.
 */
export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="bg-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="12 — HOW WE WORK"
          title={
            <span id="how-we-work-heading">
              CARE THAT GROWS{" "}
              <span className="serif-accent font-medium normal-case">
                with you.
              </span>
            </span>
          }
          description="Five clear steps from your first enquiry to the finished surface in your space."
        />

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((item, i) => (
            <Reveal key={item.step} as="li" delay={i * 70}>
              <div className="h-full border-t border-line pt-6">
                <span
                  aria-hidden
                  className="display-1 block text-3xl text-sand sm:text-4xl"
                >
                  {item.step}
                </span>
                <h3 className="display-2 mt-4 text-xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stonegray">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
