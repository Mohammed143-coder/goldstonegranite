import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { business } from "@/data/business";
// import { colourSwatch } from "@/data/products";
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
  {href:"/privacy-policy",label:"Privacy Policy"},
];

const footerGuides = siloPages.slice(0, 5);// Total 11 keyword/guide pages

export function Footer() {
  const colours = getAvailableColours().slice(0, 6);

  return (
    <footer className="mt-auto overflow-hidden border-t border-line-dark bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:pt-20">
        {/* 4-column architectural grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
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
          {/* <div>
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
          </div> */}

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
              {(business.email ) && (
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

                  </div>
                </div>
              )}
              {business.gstin && (
                <p className="flex items-center gap-2.5 text-sm text-ivory/60">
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

            {/* Google Reviews badge */}
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="4.8 out of 5 stars from 52 Google reviews — view on Google Maps"
              className="mt-6 inline-flex items-center gap-3.5 rounded-xl border border-ivory/15 bg-ivory/[0.05] px-4 py-3 transition-colors hover:border-ivory/30 hover:bg-ivory/[0.08]"
            >
              <svg
                className="h-6 w-6 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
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
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold leading-none text-ivory">
                    4.8
                  </span>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((i) => (
                      <svg
                        key={i}
                        className="h-3.5 w-3.5 text-[#FBBC05]"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.65 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                      </svg>
                    ))}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20">
                      <defs>
                        <linearGradient id="footer-star-80">
                          <stop offset="80%" stopColor="#FBBC05" />
                          <stop offset="80%" stopColor="rgba(245,241,234,0.22)" />
                        </linearGradient>
                      </defs>
                      <path
                        fill="url(#footer-star-80)"
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.65 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mt-1 text-xs text-ivory/65">100+ Google reviews</p>
              </div>
            </a>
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
            Goldstone
          </p>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pb-24 pt-6 text-xs text-ivory/50 sm:flex-row md:pb-8">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <p>
              © {new Date().getFullYear()} {business.legalName}. All rights
              reserved.
            </p>
            <Link
              href="/privacy-policy/"
              className="link-underline transition-colors hover:text-ivory"
            >
              Privacy Policy
            </Link>
          </div>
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
