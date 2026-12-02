import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { business } from "@/data/business";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const TRUST_CARDS = [
  {
    badge: "Showroom Experience",
    author: "SANGEETHA BS",
    context: "Krishnagiri · Full-Slab Viewing",
    quote:"Good quality granite at a reasonable price. Excellent customer service and friendly staff. Highly recommended!"
  },
  {
    badge: "Trader",
    author: "Surya",
    context: "South India · Bulk Support",
    quote:
      "Great quality Kota stone with a smooth finish and excellent durability. The shop provided good service, reasonable pricing, and a hassle-free purchasing experience. Highly recommended! Gold stone granties.",
  },
  {
    badge: "Material Honesty",
    author: "Raman Krish",
    context: "Jagadevipalayam · Bargur Taluk",
    quote:
      "Very good quality granite, reasonable price. Staff behaviour also very polite.Excellent collection of granite stones. Highly recommended for house construction.",
  },
] as const;

/**
 * Home — Customer Trust section in a clean Google-inspired card theme.
 * Server component (zero extra JS) to preserve Lighthouse performance.
 */
export function Testimonials() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="bg-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Header bar with Google-themed verification pill */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="08 — CUSTOMER TRUST"
            title={
              <span id="trust-heading">
                TRUSTED AT{" "}
                <span className="serif-accent font-medium normal-case">
                  the yard.
                </span>
              </span>
            }
          />

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start rounded-full border border-line bg-white px-5 py-3 text-xs font-medium text-charcoal shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze hover:shadow-md md:self-auto"
          >
            {/* Clean 4-colour Google G mark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Find Goldstone Granites on Google</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-stonegray" aria-hidden />
          </a>
        </div>

        {/* Google-inspired review cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TRUST_CARDS.map((card, i) => (
            <Reveal key={card.badge} delay={i * 80}>
              <article className="flex h-full flex-col justify-between rounded-sm border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sand hover:shadow-md sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#34A853]"
                        aria-hidden
                      />
                      {card.badge}
                    </span>
                    <span
                      aria-hidden
                      className="text-xs font-semibold tracking-tight text-stonegray"
                    >
                      Google Maps
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                    &ldquo;{card.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-line pt-4">
                  <div
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal text-xs font-semibold text-ivory"
                  >
                    {card.author.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-charcoal">
                      {card.author}
                    </p>
                    <p className="flex items-center gap-1 truncate text-xs text-stonegray">
                      <MapPin className="h-3 w-3 shrink-0 text-bronze" aria-hidden />
                      {card.context}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
