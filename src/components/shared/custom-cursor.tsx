// "use client";

// import { useEffect, useRef, useSyncExternalStore } from "react";

// const TOUCH_QUERY = "(hover: none), (pointer: coarse)";
// const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

// function subscribe(query: string) {
//   return (onChange: () => void) => {
//     const mq = window.matchMedia(query);
//     mq.addEventListener("change", onChange);
//     return () => mq.removeEventListener("change", onChange);
//   };
// }

// function useMediaMatches(query: string): boolean {
//   const getSnapshot = () => window.matchMedia(query).matches;
//   return useSyncExternalStore(subscribe(query), getSnapshot, () => false);
// }

// /**
//  * Premium desktop cursor follower.
//  * - small ring follows the pointer with rAF + transform only
//  * - expands over interactive elements (a, button, [data-cursor="link"])
//  * - shows "VIEW STONE" / "EXPLORE" over elements with data-cursor-label
//  * - hidden on touch devices and for prefers-reduced-motion
//  */
// export function CustomCursor() {
//   const isTouch = useMediaMatches(TOUCH_QUERY);
//   const reduced = useMediaMatches(REDUCED_QUERY);
//   const ringRef = useRef<HTMLDivElement>(null);
//   const labelRef = useRef<HTMLSpanElement>(null);
//   const enabled = !isTouch && !reduced;

//   useEffect(() => {
//     if (!enabled) return;
//     const ring = ringRef.current;
//     const label = labelRef.current;
//     if (!ring || !label) return;

//     let x = -100;
//     let y = -100;
//     let targetX = -100;
//     let targetY = -100;
//     let raf = 0;
//     let hoveringLink = false;
//     let currentLabel = "";

//     const onMove = (e: MouseEvent) => {
//       targetX = e.clientX;
//       targetY = e.clientY;
//     };

//     const onOver = (e: MouseEvent) => {
//       const target = e.target as HTMLElement;
//       const labelled = target.closest<HTMLElement>("[data-cursor-label]");
//       const interactive = target.closest(
//         "a, button, input, textarea, select, [role='button']"
//       );

//       const nextLabel = labelled?.dataset.cursorLabel ?? "";
//       if (nextLabel !== currentLabel) {
//         currentLabel = nextLabel;
//         label.textContent = nextLabel;
//       }
//       const nextHover = Boolean(interactive) || Boolean(nextLabel);
//       if (nextHover !== hoveringLink) {
//         hoveringLink = nextHover;
//         ring.style.width = nextHover ? (nextLabel ? "84px" : "56px") : "32px";
//         ring.style.height = nextHover ? (nextLabel ? "84px" : "56px") : "32px";
//         ring.style.borderColor = nextHover ? "#9a7650" : "rgba(28,28,26,0.5)";
//         label.style.opacity = nextLabel ? "1" : "0";
//       }
//     };

//     const loop = () => {
//       x += (targetX - x) * 0.18;
//       y += (targetY - y) * 0.18;
//       ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
//       raf = requestAnimationFrame(loop);
//     };

//     window.addEventListener("mousemove", onMove, { passive: true });
//     window.addEventListener("mouseover", onOver, { passive: true });
//     raf = requestAnimationFrame(loop);

//     return () => {
//       window.removeEventListener("mousemove", onMove);
//       window.removeEventListener("mouseover", onOver);
//       cancelAnimationFrame(raf);
//     };
//   }, [enabled]);

//   if (!enabled) return null;

//   return (
//     <div
//       ref={ringRef}
//       aria-hidden="true"
//       className="pointer-events-none fixed left-0 top-0 z-[99] flex h-8 w-8 items-center justify-center rounded-full border transition-[width,height,border-color] duration-300"
//       style={{ borderColor: "rgba(28,28,26,0.5)" }}
//     >
//       <span
//         ref={labelRef}
//         className="select-none text-[8px] font-bold uppercase tracking-[0.14em] text-bronze opacity-0 transition-opacity duration-200"
//         style={{ textAlign: "center", lineHeight: 1.1, padding: "0 4px" }}
//       />
//     </div>
//   );
// }
