import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { business, whatsappUrl } from "@/data/business";
import { StoneLink } from "@/components/shared/stone-button";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Let's Find Your Stone",
  description:
    "Visit the GoldStone Granites showroom in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, or send an enquiry about granite and natural stone for your project.",
  path: "/contact",
});

const nextSteps = [
  "You send your requirement.",
  "We check availability and match slabs to your space.",
  "You visit the showroom — or we send you the details.",
];

export default function ContactPage() {
  const whatsapp = whatsappUrl();
  const hasChannels = Boolean(business.phone || whatsapp || business.email);

  return (
    <>
    <PageHero
            eyebrow="Contact Stones"
            title={
              <>
                Let&rsquo;s find your
                <br />
                stones.
              </>
            }
            description="Send an enquiry, message us on WhatsApp, or visit us at our showroom, whichever suits you."
            image="/images/gallery/kitchen-counter.webp"
            imageAlt="Natural stone wall with dramatic raking light"
          />
      {/* Hero */}
      {/* <section
        aria-label="Contact introduction"
        className="bg-ivory px-5 pb-14 pt-36 sm:px-8"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow">Contact</p>
          <h1 className="display-1 mt-5 text-5xl text-charcoal sm:text-7xl">
            Let&rsquo;s find your{" "}
            <span className="serif-accent font-medium normal-case">
              stone.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stonegray sm:text-lg">
            Send an enquiry, message us on WhatsApp, or visit the showroom —
            whichever suits you.
          </p>
        </div>
      </section> */}

      {/* Info + form */}
      <section
        aria-label="Contact details and enquiry form"
        className="px-5 pb-24 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* LEFT — information column */}
          <div>
            {/* Showroom */}
            <div className="border-t border-line pt-6">
              <h2 className="eyebrow flex items-center gap-2">
                <MapPin className="h-4 w-4 text-bronze" aria-hidden />
                Showroom
              </h2>
              <p className="mt-3 text-lg text-charcoal">
                {business.region}, {business.state}, {business.country}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stonegray">
                Full slabs on display — walk in and compare in person.
              </p>
              {business.gstin && (
                <p className="mt-2 text-xs font-medium tracking-wide text-stonegray">
                  GSTIN: {business.gstin}
                </p>
              )}
            </div>

            {/* Directions */}
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="eyebrow">Directions</h2>
              <StoneLink
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
                className="mt-4"
              >
                <span className="inline-flex items-center gap-2">
                  Open in Google Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </StoneLink>
            </div>

            {/* Reach us — hidden channels stay hidden until verified */}
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="eyebrow">Reach Us</h2>
              {hasChannels ? (
                <ul className="mt-4 space-y-3.5">
                  {business.phone && (
                    <li>
                      <a
                        href={`tel:${business.phone}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-charcoal transition-colors hover:text-bronze"
                      >
                        <Phone className="h-4 w-4 text-bronze" aria-hidden />
                        {business.phoneDisplay || business.phone}
                      </a>
                    </li>
                  )}
                  {business.secondaryPhone && (
                    <li>
                      <a
                        href={`tel:${business.secondaryPhone}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-charcoal transition-colors hover:text-bronze"
                      >
                        <Phone className="h-4 w-4 text-bronze" aria-hidden />
                        {business.secondaryPhoneDisplay || business.secondaryPhone}
                      </a>
                    </li>
                  )}
                 
                  {business.email && (
                    <li>
                      <a
                        href={`mailto:${business.email}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-charcoal transition-colors hover:text-bronze"
                      >
                        <Mail className="h-4 w-4 text-bronze" aria-hidden />
                        {business.email}
                      </a>
                    </li>
                  )}
                  {/* {business.secondaryEmail && (
                    <li>
                      <a
                        href={`mailto:${business.secondaryEmail}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-charcoal transition-colors hover:text-bronze"
                      >
                        <Mail className="h-4 w-4 text-bronze" aria-hidden />
                        {business.secondaryEmail}
                      </a>
                    </li>
                  )} */}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-stonegray">
                  Phone, WhatsApp and email details are being updated. Please
                  use the enquiry form — every message reaches us.
                </p>
              )}
            </div>

            {/* What happens next */}
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="eyebrow">What Happens Next</h2>
              <ol className="mt-5 space-y-4">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span
                      aria-hidden
                      className="display-1 shrink-0 text-sm text-bronze"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-stonegray">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* RIGHT — enquiry form card */}
          <div className="border border-line bg-offwhite p-6 shadow-[0_1px_30px_rgba(28,28,26,0.05)] sm:p-10">
            <Suspense fallback={<div className="min-h-[480px]" />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              type: "ContactPage",
              title: "Contact — Let's Find Your Stone",
              description:
                "Visit the GoldStone Granites showroom in Jagadevipalayam, Bargur Taluk, Krishnagiri District, Tamil Nadu, or send an enquiry about granite and natural stone for your project.",
              path: "/contact",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ])
          ),
        }}
      />
    </>
  );
}
