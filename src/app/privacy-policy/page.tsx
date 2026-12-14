import type { Metadata } from "next";
import Link from "next/link";
import { business, siteUrl, whatsappUrl } from "@/data/business";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const PAGE_TITLE = "Privacy Policy & Stone Disclaimer | Goldstone Granites";
const PAGE_DESCRIPTION =
  "Privacy policy under India's DPDP Act 2023 and natural granite variation, slab inspection, packaging, and transit disclaimer for Goldstone Granites, Krishnagiri.";
const LAST_UPDATED = "December 12, 2026";

const baseMeta = pageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/privacy-policy/",
});

export const metadata: Metadata = {
  ...baseMeta,
  title: { absolute: PAGE_TITLE },
  alternates: { canonical: `${siteUrl}/privacy-policy/` },
};

const SECTIONS = [
  { id: "who-we-are", label: "1. Who We Are & Scope" },
  { id: "information-collected", label: "2. Information We Collect" },
  { id: "how-we-use", label: "3. How We Use Your Information" },
  { id: "sharing-security", label: "4. Data Sharing, Security & Retention" },
  { id: "cookies-links", label: "5. Cookies & Third-Party Links" },
  { id: "privacy-rights", label: "6. Your Privacy Rights & Consent" },
  { id: "stone-disclaimer", label: "7. GoldStone Granites Disclaimer & Contact" },
] as const;

export default function PrivacyPolicyPage() {
  const whatsappHref = whatsappUrl();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              type: "WebPage",
              title: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              path: "/privacy-policy/",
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
              { name: "Privacy Policy", path: "/privacy-policy/" },
            ])
          ),
        }}
      />

      {/* Dark editorial header band so fixed transparent navbar remains legible at y=0 */}
      <section className="bg-charcoal pb-14 pt-32 text-ivory sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow-light">LEGAL &amp; PRIVACY</p>
          <h1 className="display-1 mt-4 text-4xl text-ivory sm:text-5xl">
            Privacy Policy &amp;{" "}
            <span className="serif-accent font-medium normal-case text-sand">
              Stone Disclaimer
            </span>
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-ivory/65">
            Last Updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Single-column editorial body */}
      <article className="bg-offwhite py-14 text-charcoal sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Compact Jump-Link Table of Contents */}
          <nav
            aria-label="Privacy Policy sections"
            className="rounded-xl border border-line bg-white p-5 sm:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Contents
            </p>
            <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-stonegray transition-colors hover:text-bronze"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-10 leading-relaxed text-stonegray">
            {/* 1 */}
            <section id="who-we-are" className="scroll-mt-24 border-b border-line pb-8">
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                1. Who We Are &amp; Scope
              </h2>
              <p className="mt-3">
                <strong className="text-charcoal">{business.legalName}</strong>{" "}
                ({business.address}) owns and operates{" "}
                <span className="text-charcoal">{siteUrl}</span>, serving
                homeowners, architects, builders, contractors, and wholesale
                buyers across South India.
              </p>
              <p className="mt-3">
                For enquiries submitted through our website forms, email,
                telephone, or WhatsApp, {business.legalName} acts as the{" "}
                <strong className="text-charcoal">Data Fiduciary</strong> under
                India&rsquo;s Digital Personal Data Protection (DPDP) Act, 2023.
              </p>
            </section>

            {/* 2 */}
            <section
              id="information-collected"
              className="scroll-mt-24 border-b border-line pb-8"
            >
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                2. Information We Collect
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-charcoal">
                    Enquiry &amp; Project Details You Provide:
                  </strong>{" "}
                  Your name, company name (if applicable), phone or WhatsApp
                  number, email address, delivery city or site address, and
                  granite variety or square-footage requirements.
                </li>
                <li>
                  <strong className="text-charcoal">
                    Basic Technical &amp; Usage Data:
                  </strong>{" "}
                  Browser type, device type, pages visited, and referring source
                  used solely to maintain reliability and improve website
                  performance.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section id="how-we-use" className="scroll-mt-24 border-b border-line pb-8">
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                3. How We Use Your Information
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Respond to enquiries, share per-sq.-ft. quotations, and
                  schedule showroom visits or live WhatsApp video slab
                  walkthroughs.
                </li>
                <li>
                  Coordinate slab loading, interstate dispatch, GST invoicing
                  (GSTIN: {business.gstin}), and e-Way bill documentation.
                </li>
                <li>
                  Maintain website security, prevent spam submissions, and
                  comply with applicable Indian tax and statutory requirements.
                </li>
              </ul>
            </section>

            {/* 4 */}
            <section
              id="sharing-security"
              className="scroll-mt-24 border-b border-line pb-8"
            >
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                4. Data Sharing, Security &amp; Retention
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  We do not sell, trade, or rent your personal information to
                  third parties.
                </li>
                <li>
                  Information is shared only when strictly necessary with
                  transport and logistics partners for slab delivery, IT/hosting
                  or form-processing providers, or legal authorities when
                  required by law.
                </li>
                <li>
                  All site traffic is protected via HTTPS encryption with
                  restricted internal access. Records are retained only as long
                  as needed to serve your enquiry or order and satisfy statutory
                  GST and tax retention periods.
                </li>
              </ul>
            </section>

            {/* 5 */}
            <section
              id="cookies-links"
              className="scroll-mt-24 border-b border-line pb-8"
            >
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                5. Cookies &amp; Third-Party Links
              </h2>
              <p className="mt-3">
                This website may use essential and basic analytics cookies to
                ensure smooth navigation and understand aggregate site usage. You
                can manage or disable cookies at any time through your browser
                settings.
              </p>
              <p className="mt-3">
                External links on our site — including WhatsApp, Google Maps,
                and social media channels — are governed by those respective
                platforms&rsquo; own privacy policies.
              </p>
            </section>

            {/* 6 */}
            <section
              id="privacy-rights"
              className="scroll-mt-24 border-b border-line pb-8"
            >
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                6. Your Privacy Rights &amp; Consent Withdrawal
              </h2>
              <p className="mt-3">
                Under India&rsquo;s DPDP Act, 2023, you may request access to,
                correction of, or deletion of your personal data, withdraw
                consent or opt out of updates at any time, or nominate a
                representative as permitted by law.
              </p>
              <p className="mt-3">
                Requests may be sent to{" "}
                <a
                  href={`mailto:${business.email}`}
                  className="font-medium text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                >
                  {business.email}
                </a>
                , by phone, or via our{" "}
                <Link
                  href="/contact/"
                  className="font-medium text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                >
                  Contact page
                </Link>
                , and will be acknowledged and addressed within 30 days.
              </p>
            </section>

            {/* 7 */}
            <section id="stone-disclaimer" className="scroll-mt-24 space-y-4">
              <h2 className="display-2 text-xl text-charcoal sm:text-2xl">
                7. GoldStone Granite, Packaging &amp; Delivery Disclaimer
              </h2>
              <p>
                <strong className="text-charcoal">
                  Accuracy of Information:
                </strong>{" "}
                We strive to keep all website specifications, dimensions, and
                photographs accurate; any unintentional errors are corrected
                promptly when reported.
              </p>
              <p>
                <strong className="text-charcoal">
                  GoldStone Granite Variation:
                </strong>{" "}
                Granite is a natural quarried stone, so variations in colour,
                veining, and mineral grain are inherent. We encourage full-slab
                inspection at our Krishnagiri yard or live video/sample approval
                before dispatch.
              </p>
              <p>
                <strong className="text-charcoal">
                  Packaging &amp; Transit:
                </strong>{" "}
                Slabs are securely loaded on cushioned frames for safe delivery.
                Because natural stone can be vulnerable during transit, transit
                insurance coverage is available on request.
              </p>
              <p>
                <strong className="text-charcoal">Delivery Timelines:</strong>{" "}
                While we aim for timely dispatch across South India, delays
                caused by weather, natural disasters, or highway/civil
                disruptions will be communicated promptly.
              </p>

              {/* Privacy & Grievance Contact Box */}
              <div className="mt-6 rounded-xl border border-line bg-white p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Privacy &amp; Grievance Contact
                </p>
                <p className="mt-2 font-semibold text-charcoal">
                  {business.legalName} ({business.founder.name})
                </p>
                <p className="mt-1 text-sm">{business.address}</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <a
                    href={`mailto:${business.email}`}
                    className="text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                  >
                    {business.email}
                  </a>
                  <a
                    href={`tel:${business.phone}`}
                    className="text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                  >
                    {business.phoneDisplay}
                  </a>
                  {business.secondaryPhone && (
                    <a
                      href={`tel:${business.secondaryPhone}`}
                      className="text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                    >
                      {business.secondaryPhoneDisplay}
                    </a>
                  )}
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal underline decoration-bronze/50 underline-offset-4 hover:text-bronze"
                    >
                      WhatsApp Enquiry
                    </a>
                  )}
                  <Link
                    href="/contact/"
                    className="font-medium text-bronze hover:underline"
                  >
                    Contact Page →
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
