"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { business } from "@/data/business";
import { COLLECTION_NAV_MENU as COLLECTION_MENU } from "@/data/product-range";
import { useQuote } from "@/components/shared/quote-modal";
import { NavSearch } from "@/components/layout/nav-search";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/products", label: "Collection" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<number | null>(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collectionRef = useRef<HTMLDivElement>(null);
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

  // Close desktop flyout on Escape or outside click.
  useEffect(() => {
    if (!collectionOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCollectionOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!collectionRef.current?.contains(e.target as Node)) {
        setCollectionOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [collectionOpen]);

  // Scroll to hash target after cross-page navigation and GSAP ScrollTrigger pins settle.
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    return () => clearTimeout(t);
  }, [pathname]);

  function openCollection() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setCollectionOpen(true);
  }

  function scheduleCloseCollection() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setCollectionOpen(false);
    }, 120);
  }

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false
  ) {
    if (closeMenu) setMenuOpen(false);
    setCollectionOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      window.history.replaceState(null, "", href);
      document
        .getElementById(href.slice(2))
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }

  const currentCategory = COLLECTION_MENU[activeCategory] ?? COLLECTION_MENU[0];
  const forceSolid =
    pathname.startsWith("/products/") && pathname !== "/products/";
  const isSolid = scrolled || menuOpen || forceSolid;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500",
          isSolid
            ? "border-b border-line/80 bg-offwhite/90 shadow-[0_1px_24px_rgba(28,28,26,0.06)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-500 sm:px-8",
            isSolid ? "h-16" : "h-20"
          )}
        >
          {/* Logo — white on dark hero, gold on scrolled/solid light bar */}
          <Link
            href="/"
            className="group relative flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
            aria-label={`${business.legalName} — home`}
          >
            <Image
              src="/images/hero/goldstone-logo.png"
              alt={`${business.legalName} logo`}
              width={160}
              height={90}
              priority
              className={cn(
                "h-14 w-auto shrink-0 object-contain transition-opacity duration-300 sm:h-16 md:h-28",
                isSolid ? "pointer-events-none opacity-0" : "opacity-100"
              )}
            />
            <Image
              src="/images/hero/goldstone-gold.png"
              alt={`${business.legalName} logo`}
              width={160}
              height={55}
              priority
              className={cn(
                "pointer-events-none absolute left-0 top-1/2 h-9 w-auto -translate-y-1/2 object-contain transition-opacity duration-300 sm:h-10 md:h-12",
                isSolid ? "opacity-100" : "opacity-0"
              )}
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.label === "Collection") {
                return (
                  <div
                    key={item.href}
                    ref={collectionRef}
                    className="relative"
                    onMouseEnter={openCollection}
                    onMouseLeave={scheduleCloseCollection}
                    onBlur={(e) => {
                      if (!collectionRef.current?.contains(e.relatedTarget)) {
                        setCollectionOpen(false);
                      }
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (closeTimerRef.current) {
                          clearTimeout(closeTimerRef.current);
                          closeTimerRef.current = null;
                        }
                        setCollectionOpen((v) => !v);
                      }}
                      data-active={active}
                      aria-haspopup="true"
                      aria-expanded={collectionOpen}
                      className={cn(
                        "link-underline inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors",
                        isSolid
                          ? active
                            ? "text-bronze"
                            : "text-charcoal hover:text-bronze"
                          : active
                            ? "text-sand"
                            : "text-ivory/85 hover:text-ivory"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          collectionOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {/* Invisible pt-2 hover bridge + Two-level flyout (always in DOM for SEO) */}
                    <div
                      className={cn(
                        "absolute left-0 top-full pt-2 transition-all duration-150",
                        collectionOpen
                          ? "pointer-events-auto visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1 opacity-0"
                      )}
                    >
                      <div className="relative flex items-start">
                        {/* Primary Panel: Granite / Marble / Tiles */}
                        <ul
                          role="menu"
                          aria-label="Stone categories"
                          className="min-w-[210px] rounded-xl bg-white py-2 shadow-xl ring-1 ring-black/5"
                        >
                          {COLLECTION_MENU.map((cat, idx) => {
                            const isActive = idx === activeCategory;
                            return (
                              <li key={cat.label} role="none">
                                <button
                                  type="button"
                                  role="menuitem"
                                  aria-expanded={isActive}
                                  onMouseEnter={() => setActiveCategory(idx)}
                                  onFocus={() => setActiveCategory(idx)}
                                  onClick={() => setActiveCategory(idx)}
                                  className={cn(
                                    "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors",
                                    isActive
                                      ? "bg-[#F4F5F7] font-medium text-charcoal"
                                      : "text-stonegray hover:bg-[#F4F5F7]/70 hover:text-charcoal"
                                  )}
                                >
                                  <span>{cat.label}</span>
                                  <ChevronRight
                                    aria-hidden="true"
                                    className="h-4 w-4 text-stonegray"
                                  />
                                </button>
                              </li>
                            );
                          })}
                        </ul>

                        {/* Secondary Flyout Panel: pl-2 invisible hover bridge */}
                        <div className="pl-2">
                          <ul
                            role="menu"
                            aria-label={`${currentCategory.label} collection`}
                            className="min-w-[230px] rounded-xl bg-white py-2.5 shadow-xl ring-1 ring-black/5"
                          >
                            {currentCategory.items.map((sub) => (
                              <li key={sub.label} role="none">
                                <Link
                                  href={sub.href}
                                  role="menuitem"
                                  onClick={() => setCollectionOpen(false)}
                                  className="block px-4 py-2 text-sm text-charcoal/80 transition-colors hover:bg-[#F4F5F7] hover:text-charcoal"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  data-active={active}
                  className={cn(
                    "link-underline text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors",
                    isSolid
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
                isSolid
                  ? "bg-charcoal text-ivory hover:bg-bronze"
                  : "border border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal"
              )}
            >
              Request a Quote
            </button>
          </nav>

          {/* Search + Mobile hamburger */}
          <div className="flex items-center gap-1">
            <NavSearch scrolled={isSolid} menuOpen={menuOpen} />
            <button
              className={cn(
                "flex h-11 w-11 items-center justify-center md:hidden",
                isSolid ? "text-charcoal" : "text-ivory"
              )}
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — rendered outside <header> so backdrop-blur doesn't trap fixed positioning */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-[65] flex flex-col overflow-y-auto bg-offwhite transition-all duration-400 md:hidden",
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center gap-1 px-8 py-6"
        >
          {nav.map((item, i) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.label === "Collection") {
              return (
                <div
                  key={item.href}
                  style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
                  className={cn(
                    "border-b border-line transition-all duration-500",
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setMobileCollectionOpen((v) => !v)}
                    aria-haspopup="true"
                    aria-expanded={mobileCollectionOpen}
                    className="flex w-full items-center justify-between py-4 text-left"
                  >
                    <span
                      className={cn(
                        "display-2 text-3xl",
                        active ? "text-bronze" : "text-charcoal"
                      )}
                    >
                      {item.label}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 text-charcoal transition-transform duration-200",
                        mobileCollectionOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {mobileCollectionOpen && (
                    <div className="mb-3 space-y-2 pl-3">
                      {COLLECTION_MENU.map((cat, cIdx) => {
                        const catOpen = mobileCategory === cIdx;
                        return (
                          <div key={cat.label}>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileCategory(catOpen ? null : cIdx)
                              }
                              aria-expanded={catOpen}
                              className="flex w-full items-center justify-between py-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal"
                            >
                              <span>{cat.label}</span>
                              <ChevronDown
                                aria-hidden="true"
                                className={cn(
                                  "h-4 w-4 text-stonegray transition-transform duration-200",
                                  catOpen && "rotate-180"
                                )}
                              />
                            </button>
                            {catOpen && (
                              <ul className="space-y-1 border-l border-line pl-3 pb-1">
                                {cat.items.map((sub) => (
                                  <li key={sub.label}>
                                    <Link
                                      href={sub.href}
                                      onClick={() => setMenuOpen(false)}
                                      className="block py-1 text-sm text-stonegray hover:text-charcoal"
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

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
