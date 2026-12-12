"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

interface NavSearchProps {
  scrolled: boolean;
  menuOpen: boolean;
}

const MAX_RESULTS = 6;

export function NavSearch({ scrolled, menuOpen }: NavSearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    return products.filter((p) => {
      const name = p.name.toLowerCase();
      const finish = (p.finish ?? "").toLowerCase();
      const category = p.category.toLowerCase();
      return (
        name.includes(trimmed) ||
        finish.includes(trimmed) ||
        category.includes(trimmed)
      );
    });
  }, [trimmed]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function closeSearch() {
    setOpen(false);
    setQuery("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmed) return;
    if (matches.length > 0) {
      router.push(`/products/${matches[0].slug}/`);
      closeSearch();
    } else {
      closeSearch();
      router.push("/search/not-found/");
    }
  }

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close product search" : "Search products"}
        aria-expanded={open}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
          scrolled || menuOpen
            ? "text-charcoal hover:text-bronze"
            : "text-ivory/85 hover:text-ivory"
        )}
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Search className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          role="search"
          aria-label="Search granite products"
          className="fixed inset-x-4 top-[4.25rem] z-[75] rounded-xl border border-line bg-white p-2 shadow-xl ring-1 ring-black/5 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80"
        >
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Search
              className="ml-2 h-4 w-4 shrink-0 text-stonegray"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search granite, finish, category…"
              aria-label="Search granite, finish, or category"
              className="h-9 w-full bg-transparent text-sm text-charcoal placeholder:text-stonegray focus:outline-none"
            />
          </form>

          {trimmed.length > 0 && (
            <div className="mt-1.5 border-t border-line pt-1.5">
              {matches.length > 0 ? (
                <ul className="max-h-64 divide-y divide-line/60 overflow-y-auto">
                  {matches.slice(0, MAX_RESULTS).map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}/`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[#F4F5F7]"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.alt ?? product.name}
                          width={36}
                          height={36}
                          className="h-9 w-9 shrink-0 rounded object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-charcoal">
                            {product.name}
                          </p>
                          <p className="truncate text-xs text-stonegray">
                            {product.finish
                              ? `${product.finish} · ${product.category}`
                              : product.category}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeSearch();
                    router.push("/search/not-found/");
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs text-stonegray transition-colors hover:bg-[#F4F5F7] hover:text-charcoal"
                >
                  No stones matched &ldquo;{query.trim()}&rdquo; — Press Enter
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
