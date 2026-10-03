"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * HeroText — typography sub-components for the signature scroll hero.
 * Each piece is individually ref-able so HeroScene can animate them
 * on independent depth planes.
 */

// ── Brand lockup ─────────────────────────────────────────────────────────────

interface HeroBrandProps { className?: string }

export const HeroBrand = forwardRef<HTMLDivElement, HeroBrandProps>(
  function HeroBrand({ className }, ref) {
    return (
      <div
        ref={ref}
        data-hero-brand
        className={cn("pointer-events-none will-change-transform", className)}
      >
        <p
          data-hero-eyebrow
          className="mb-4 text-[10px] font-semibold uppercase tracking-[0.4em] text-sand/75 sm:text-[11px]"
        >
          Granite &amp; Natural Stone — Krishnagiri
        </p>

        <h1 className="leading-[0.88] text-ivory" aria-label="Perfect Stones">
          {/* PERFECT */}
          <span data-hero-word="perfect" className="block overflow-hidden">
            <span
              data-hero-word-inner
              className="block font-extrabold uppercase tracking-[-0.03em] text-[17vw] will-change-transform sm:text-[13vw] lg:text-[11.5vw] xl:text-[10rem]"
            >
              PERFECT
            </span>
          </span>

          {/* stones (serif italic) */}
          <span data-hero-word="stones" className="block overflow-hidden">
            <span
              data-hero-word-inner
              className="block font-extrabold uppercase tracking-[-0.03em] text-[17vw] will-change-transform sm:text-[13vw] lg:text-[11.5vw] xl:text-[10rem]"
            >
              <span className="serif-accent font-medium normal-case tracking-normal text-[18vw] sm:text-[14vw] lg:text-[12vw] xl:text-[10.8rem]">
                stones
              </span>
            </span>
          </span>
        </h1>
      </div>
    );
  }
);

// ── Statement phrases (cross-fade during scroll) ──────────────────────────────

interface HeroStatementProps { className?: string }

export const HeroStatement = forwardRef<HTMLDivElement, HeroStatementProps>(
  function HeroStatement({ className }, ref) {
    return (
      <div
        ref={ref}
        data-hero-statement
        className={cn("will-change-transform", className)}
      >
        {/* Phrase 1 — initial */}
        <div data-hero-phrase="1" className="absolute bottom-0 left-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ivory/70 sm:text-[13px]">
            Stone that<br />makes the space.
          </p>
        </div>

        {/* Phrase 2 */}
        <div data-hero-phrase="2" className="absolute bottom-0 left-0 opacity-0" aria-hidden>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ivory/70 sm:text-[13px]">
            Natural.<br />Tactile. Timeless.
          </p>
        </div>

        {/* Phrase 3 */}
        <div data-hero-phrase="3" className="absolute bottom-0 left-0 opacity-0" aria-hidden>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ivory/70 sm:text-[13px]">
            Explore the<br />collection.
          </p>
        </div>
      </div>
    );
  }
);

// ── CTA block ────────────────────────────────────────────────────────────────

interface HeroCtaProps {
  className?: string;
  onQuote?: () => void;
}

export const HeroCta = forwardRef<HTMLDivElement, HeroCtaProps>(
  function HeroCta({ className, onQuote }, ref) {
    return (
      <div
        ref={ref}
        data-hero-cta
        className={cn("flex flex-col gap-3 will-change-transform sm:flex-row sm:items-center sm:gap-4", className)}
      >
        <Link
          href="/products"
          id="hero-explore-link"
          className="group/btn inline-flex h-14 items-center gap-3 border border-ivory/40 px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        >
          <span>Explore Collection</span>
          <span className="h-px w-6 bg-current transition-all duration-300 group-hover/btn:w-9" />
        </Link>

        <button
          id="hero-quote-btn"
          type="button"
          onClick={onQuote}
          className="inline-flex h-14 items-center px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory/60 transition-all duration-300 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        >
          Request a Quote
        </button>
      </div>
    );
  }
);

// ── Scroll cue ────────────────────────────────────────────────────────────────

interface HeroScrollCueProps {
  cueLineRef?: React.RefObject<HTMLSpanElement | null>;
  className?: string;
}

export function HeroScrollCue({ cueLineRef, className }: HeroScrollCueProps) {
  return (
    <div
      data-hero-cue-inner
      className={cn("flex flex-col items-center gap-3 pointer-events-none", className)}
    >
      <p className="text-[9px] font-semibold uppercase tracking-[0.42em] text-sand/55">
        Scroll
      </p>
      <span className="relative block h-14 w-px overflow-hidden bg-ivory/12">
        <span
          ref={cueLineRef}
          className="absolute inset-0 block w-px bg-bronze"
        />
      </span>
    </div>
  );
}

// ── Location tag ──────────────────────────────────────────────────────────────

export function HeroLocation({ className }: { className?: string }) {
  return (
    <p
      data-hero-meta
      className={cn(
        "text-[10px] font-semibold uppercase tracking-[0.45em] text-sand/45 [writing-mode:vertical-rl]",
        className
      )}
    >
      Krishnagiri • Tamil Nadu
    </p>
  );
}
