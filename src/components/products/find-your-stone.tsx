"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoneButton } from "@/components/shared/stone-button";
import { colourSwatch } from "@/data/products";
import { findYourStone } from "@/lib/product-utils";
import { cn } from "@/lib/utils";

const APPLICATION_OPTIONS = [
  "Kitchen",
  "Flooring",
  "Staircase",
  "Wall Cladding",
  "Vanity",
  "Commercial Interiors",
] as const;

const STYLE_OPTIONS = [
  { value: "Even & quiet", line: "Uniform tone, calm grain." },
  { value: "Movement & drama", line: "Waves, swirls, bold character." },
  { value: "Sparkle & depth", line: "Flecks and shimmer that catch the light." },
] as const;

const STEP_LABELS = ["THE SPACE", "THE COLOUR", "THE FEEL"] as const;

interface FindYourStoneProps {
  /** Available colour families, in canonical order. */
  colours: string[];
}

/**
 * "Find your stone" discovery tool — three deliberate steps answered by
 * the visitor, then a deterministic shortlist (no AI, no scoring tricks:
 * ranking comes from findYourStone in product-utils).
 */
export function FindYourStone({ colours }: FindYourStoneProps) {
  const [step, setStep] = useState(0); // 0–2 = questions, 3 = result
  const [application, setApplication] = useState("");
  const [colour, setColour] = useState("");
  const [style, setStyle] = useState("");

  const results = useMemo(
    () =>
      findYourStone({
        application: application || undefined,
        colour: colour || undefined,
        style: style || undefined,
      }),
    [application, colour, style]
  );

  const isResult = step >= 3;

  function choose(value: string) {
    if (step === 0) {
      setApplication(value);
      setStep(1);
    } else if (step === 1) {
      setColour(value);
      setStep(2);
    } else {
      setStyle(value);
      setStep(3);
    }
  }

  function reset() {
    setApplication("");
    setColour("");
    setStyle("");
    setStep(0);
  }

  function optionClasses(active: boolean) {
    return cn(
      "rounded-2xl border px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
      active
        ? "border-bronze bg-charcoal text-ivory"
        : "border-line text-charcoal hover:bg-ivory"
    );
  }

  return (
    <div className="mt-12 border border-line bg-offwhite p-6 sm:p-10 lg:p-12">
      {/* Step announcements for screen readers */}
      <p aria-live="polite" className="sr-only">
        {isResult
          ? "Showing your stone shortlist."
          : `Step ${step + 1} of 3: ${STEP_LABELS[step]}.`}
      </p>

      {isResult ? (
        <div
          key="result"
          className="animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          <p className="eyebrow">STONE SHORTLIST</p>
          <h3 className="display-2 mt-3 text-3xl text-charcoal sm:text-4xl">
            YOUR SHORTLIST
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-stonegray">
            Based on your answers — {application || "any space"},{" "}
            {colour || "any colour"}, {style || "any character"}.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {results.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                data-cursor-label="VIEW STONE"
                aria-label={`View ${p.name} — ${p.colour} ${p.category.toLowerCase()}`}
                className="group flex items-center gap-4 border border-line p-4 transition-colors hover:border-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-sand">
                  <Image
                    src={p.images[0]}
                    alt={`${p.name} ${p.category.toLowerCase()} texture`}
                    fill
                    sizes="80px"
                    quality={70}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold uppercase tracking-[0.12em] text-charcoal transition-colors group-hover:text-bronze">
                    {p.name}
                  </p>
                  <p className="mt-1 text-xs text-stonegray">
                    {p.colour} • {p.category}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                    View stone
                    <ArrowRight
                      aria-hidden
                      className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <StoneButton variant="ghost" className="mt-8" onClick={reset}>
            Start again
          </StoneButton>
        </div>
      ) : (
        <div
          key={step}
          className="animate-in fade-in slide-in-from-bottom-2 duration-400"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">
              STEP {String(step + 1).padStart(2, "0")} — {STEP_LABELS[step]}
            </p>
            <p className="text-xs font-semibold tracking-[0.22em] text-stonegray">
              {String(step + 1).padStart(2, "0")} / 03
            </p>
          </div>

          <h3 className="display-2 mt-6 text-2xl text-charcoal sm:text-3xl">
            {step === 0 && "Where will it live?"}
            {step === 1 && "Which colour family draws you?"}
            {step === 2 && "What should the stone feel like?"}
          </h3>

          {step === 0 && (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {APPLICATION_OPTIONS.map((app) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => choose(app)}
                  aria-pressed={application === app}
                  className={optionClasses(application === app)}
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.14em]">
                    {app}
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-stonegray"
                    />
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {colours.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => choose(c)}
                  aria-pressed={colour === c}
                  className={optionClasses(colour === c)}
                >
                  <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.12em]">
                    <span
                      aria-hidden
                      className="h-4 w-4 shrink-0 rounded-full border border-line"
                      style={{ backgroundColor: colourSwatch[c] }}
                    />
                    {c}
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {STYLE_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => choose(s.value)}
                  aria-pressed={style === s.value}
                  className={optionClasses(style === s.value)}
                >
                  <span className="block text-sm font-bold uppercase tracking-[0.14em]">
                    {s.value}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 block text-xs",
                      style === s.value ? "text-ivory/70" : "text-stonegray"
                    )}
                  >
                    {s.line}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {step > 0 && (
              <StoneButton
                variant="outline"
                onClick={() => setStep(step - 1)}
              >
                Back
              </StoneButton>
            )}
            <StoneButton variant="primary" onClick={() => setStep(step + 1)}>
              {step === 2 ? "See shortlist" : "Next"}
            </StoneButton>
            <span className="text-[11px] text-stonegray">
              Optional — choose an answer or skip ahead.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
