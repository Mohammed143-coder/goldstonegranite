import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const ITEMS = [
  {
    num: "01",
    keyword: "SELECTION",
    description:
      "A wide range of granites in multiple colours and patterns, chosen slab by slab.",
  },
  {
    num: "02",
    keyword: "INSPECTION",
    description:
      "See the full slab before you decide — texture, veins and polish, in person.",
  },
  {
    num: "03",
    keyword: "GUIDANCE",
    description:
      "Practical advice on what fits your space, usage and budget — no pressure.",
  },
  {
    num: "04",
    keyword: "HANDLING",
    description:
      "Careful loading, transport and support until the material reaches your site.",
  },
  {
    num: "05",
    keyword: "ACCESS",
    description:
      "Located on Thiruvannamalai Main Road, Jagadevipalayam, Bargur Taluk, Krishnagiri — visit easily, revisit often.",
  },
  {
    num: "06",
    keyword: "ENQUIRY",
    description:
      "Straightforward enquiries by phone, WhatsApp or the website — quick, honest answers.",
  },
] as const;

/**
 * 08 — WHY PERFECT STONES. Editorial numbered list — no icon cards.
 */
export function WhyUs() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="10 — WHY NATURAL STONES"
          title={
            <>
              WHY{" "}
              <span className="serif-accent font-medium normal-case">Natural Stones</span>{" "}
              GRANITES.
            </>
          }
        />

        <div className="mt-14 border-b border-line lg:max-w-5xl">
          {ITEMS.map((item, i) => (
            <Reveal key={item.num} delay={i * 70}>
              <div className="grid gap-1.5 border-t border-line py-6 sm:grid-cols-[80px_1fr_2fr] sm:items-baseline sm:gap-6 sm:py-7">
                <span
                  aria-hidden
                  className="display-1 text-4xl leading-none text-sand sm:text-5xl"
                >
                  {item.num}
                </span>
                <h3 className="display-2 text-xl text-charcoal sm:text-2xl">
                  {item.keyword}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-stonegray sm:text-base">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
