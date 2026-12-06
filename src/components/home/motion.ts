"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Shared handle to the page's Lenis instance (null when reduced motion is on). */
export const lenisStore: { current: Lenis | null } = { current: null };

export function scrollToSection(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenisStore.current) {
    lenisStore.current.scrollTo(target, { offset: 0, duration: 1.6 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenisStore.current) lenisStore.current.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Runs GSAP setup scoped to `scope`, only when motion is allowed. Everything
 * created inside (tweens, ScrollTriggers) is reverted on unmount or when the
 * media query flips, so nothing leaks between navigations.
 */
export function useScrollScene(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { isDesktop: boolean; root: HTMLElement }) => void
) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", isDesktop: "(min-width: 768px)" },
      (context) => {
        const { motion, isDesktop } = context.conditions as { motion: boolean; isDesktop: boolean };
        if (!motion) return;
        setup({ isDesktop, root });
      }
    );
    return () => mm.revert();
    // setup is intentionally static per section
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
