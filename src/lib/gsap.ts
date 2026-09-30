"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/** True when the user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True when viewport is below the given breakpoint (default lg / 1024). */
export function isSmallViewport(breakpoint = 1024): boolean {
  if (typeof window === "undefined") return true;
  return window.innerWidth < breakpoint;
}

export { gsap, ScrollTrigger };
