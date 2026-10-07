import Link from "next/link";
import { business } from "@/data/business";
import { getAvailableColours } from "@/lib/product-utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const colours = getAvailableColours().slice(0, 6);

  return (
    <footer className="mt-auto border-t border-line-dark bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-baseline gap-2"
              aria-label={`${business.legalName} — home`}
            >
              <span className="display-1 text-2xl tracking-[0.08em]">
                Stones
              </span>
              {/* <span className="serif-accent text-2xl lowercase text-sand">
                stones
              </span> */}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
              {business.category} for homes, interiors and projects. Visit our
              showroom in {business.region}, {business.state} — see the slabs,
              compare the tones, choose in person.
            </p>
            <p className="eyebrow-light mt-8">Stone that makes the space.</p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <p className="eyebrow-light">Explore</p>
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

          {/* Colours + visit */}
          <div>
            <p className="eyebrow-light">By Colour</p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {colours.map((c) => (
                <li key={c}>
                  <Link
                    href={`/products?colour=${c}`}
                    className="link-underline text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow-light mt-8">Visit</p>
            <p className="mt-5 text-sm leading-relaxed text-ivory/75">
              {business.region}
              <br />
              {business.state}, {business.country}
            </p>
            {business.phone && (
              <p className="mt-3 text-sm text-ivory/75">
                <a href={`tel:${business.phone}`} className="link-underline">
                  {business.phoneDisplay || business.phone}
                </a>
              </p>
            )}
            {business.email && (
              <p className="mt-1 text-sm text-ivory/75">
                <a href={`mailto:${business.email}`} className="link-underline">
                  {business.email}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.legalName}. All rights
            reserved.
          </p>
          <p>
            Granite &amp; Natural Stone • {business.city} • {business.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
