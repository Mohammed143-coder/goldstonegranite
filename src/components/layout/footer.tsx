import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { business } from "@/data/business";
import { colourSwatch } from "@/data/products";
import { siloPages } from "@/data/silo-pages";
import { getAvailableColours } from "@/lib/product-utils";

const nav = [
  { href: "/", label: "Home" },
  // { href: "/about", label: "About" },
  { href: "/#about", label: "About" },
  { href: "/products", label: "Products" },
  // { href: "/gallery", label: "Gallery" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const footerGuides = siloPages.slice(0, 4);

export function Footer() {
  const colours = getAvailableColours().slice(0, 6);

  return (
    <footer className="mt-auto overflow-hidden border-t border-line-dark bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:pt-20">
        {/* 4-column architectural grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Col 1: Explore */}
          <nav aria-label="Footer">
            <p className="eyebrow-light border-b border-line-dark pb-3">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 2: By Colour with tactile swatches */}
          <div>
            <p className="eyebrow-light border-b border-line-dark pb-3">
              By Colour
            </p>
            <ul className="mt-5 space-y-3">
              {colours.map((c) => (
                <li key={c}>
                  <Link
                    href={`/products?colour=${c}`}
                    className="group inline-flex items-center gap-2.5 text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 border border-ivory/25 transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: colourSwatch[c] ?? "#9a7650" }}
                    />
                    <span className="link-underline">{c}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Showroom & Contact */}
          <div>
            <p className="eyebrow-light border-b border-line-dark pb-3">
              Showroom &amp; Contact
            </p>
            <div className="mt-5 space-y-3.5 text-sm text-ivory/75">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-sand"
                  aria-hidden="true"
                />
                <span>{business.address}</span>
              </p>
              <p className="pl-[26px]">
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sand transition-colors hover:text-ivory"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
              {(business.phone || business.secondaryPhone) && (
                <div className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-sand"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    {business.phone && (
                      <a href={`tel:${business.phone}`} className="link-underline w-fit">
                        {business.phoneDisplay || business.phone}
                      </a>
                    )}
                    {business.secondaryPhone && (
                      <a
                        href={`tel:${business.secondaryPhone}`}
                        className="link-underline w-fit"
                      >
                        {business.secondaryPhoneDisplay || business.secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>
              )}
              {(business.email || business.secondaryEmail) && (
                <div className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-sand"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    {business.email && (
                      <a href={`mailto:${business.email}`} className="link-underline break-all w-fit">
                        {business.email}
                      </a>
                    )}
                    {business.secondaryEmail && (
                      <a href={`mailto:${business.secondaryEmail}`} className="link-underline break-all w-fit">
                        {business.secondaryEmail}
                      </a>
                    )}
                  </div>
                </div>
              )}
              {business.gstin && (
                <p className="flex items-center gap-2.5 text-xs text-ivory/60">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-sand/80"
                    aria-hidden="true"
                  />
                  <span>GSTIN: {business.gstin}</span>
                </p>
              )}
            </div>
          </div>

          {/* Col 4: Guides & Reach */}
          <div>
            <p className="eyebrow-light border-b border-line-dark pb-3">
              Guides &amp; Reach
            </p>
            <ul className="mt-5 space-y-3">
              {footerGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/${guide.slug}`}
                    className="link-underline text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized outlined brand watermark */}
        <div
          aria-hidden="true"
          className="mt-16 select-none overflow-hidden text-center"
        >
          <p
            className="display-1 whitespace-nowrap text-[13.5vw] font-semibold leading-[0.88] tracking-[0.04em] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(245, 241, 234, 0.14)" }}
          >
            NATURAL STONES
          </p>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pb-24 pt-6 text-xs text-ivory/50 sm:flex-row md:pb-8">
          <p>
            © {new Date().getFullYear()} {business.legalName}. All rights
            reserved.
          </p>
          <a
            href="https://coderzweb.in"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-ivory"
          >
            Crafted with ❤️ by CoderzWeb
          </a>
        </div>
      </div>
    </footer>
  );
}
