"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { business } from "@/data/business";
import { useQuote } from "@/components/shared/quote-modal";

const nav = [
  { href: "/", label: "Home" },
  // { href: "/about", label: "About" },
  { href: "/#about", label: "About" },
  { href: "/products", label: "Products" },
  // { href: "/gallery", label: "Gallery" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openQuote } = useQuote();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Scroll to hash target after cross-page navigation and GSAP ScrollTrigger pins settle.
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    return () => clearTimeout(t);
  }, [pathname]);

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false
  ) {
    if (closeMenu) setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      window.history.replaceState(null, "", href);
      document
        .getElementById(href.slice(2))
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500",
          scrolled || menuOpen
            ? "border-b border-line/80 bg-offwhite/95 shadow-[0_1px_24px_rgba(28,28,26,0.06)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-500 sm:px-8",
            scrolled || menuOpen ? "h-16" : "h-20"
          )}
        >
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-baseline gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
          aria-label={`${business.legalName} — home`}
        >
          <span
            className={cn(
              "display-1 text-lg tracking-[0.08em] transition-colors sm:text-xl",
              scrolled || menuOpen ? "text-charcoal" : "text-ivory"
            )}
          >
            {business.name}
          </span>
          {/* <span
            className={cn(
              "serif-accent text-lg lowercase transition-colors sm:text-xl",
              scrolled || menuOpen ? "text-bronze" : "text-sand"
            )}
          >
            stones
          </span> */}
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-active={active}
                className={cn(
                  "link-underline text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors",
                  scrolled
                    ? active
                      ? "text-bronze"
                      : "text-charcoal hover:text-bronze"
                    : active
                      ? "text-sand"
                      : "text-ivory/85 hover:text-ivory"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={() => openQuote()}
            className={cn(
              "h-10 rounded-2xl px-5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-px",
              scrolled
                ? "bg-charcoal text-ivory hover:bg-bronze"
                : "border border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal"
            )}
          >
            Request a Quote
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={cn(
            "flex h-11 w-11 items-center justify-center md:hidden",
            scrolled || menuOpen ? "text-charcoal" : "text-ivory"
          )}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      </header>

      {/* Mobile menu — rendered outside <header> so backdrop-blur doesn't trap fixed positioning */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-[65] flex flex-col bg-offwhite transition-all duration-400 md:hidden",
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center gap-1 px-8"
        >
          {nav.map((item, i) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, true)}
                style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
                className={cn(
                  "display-2 border-b border-line py-4 text-3xl transition-all duration-500",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                  active ? "text-bronze" : "text-charcoal"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-8 pb-10">
          <button
            onClick={() => {
              setMenuOpen(false);
              openQuote();
            }}
            className="h-13 w-full rounded-2xl bg-charcoal py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory"
          >
            Request a Quote
          </button>
          <p className="mt-4 text-center text-xs tracking-wide text-stonegray">
            {business.region} • {business.state}
          </p>
        </div>
      </div>
    </>
  );
}
