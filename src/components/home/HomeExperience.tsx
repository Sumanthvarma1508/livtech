"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, lenisStore } from "./motion";

/**
 * Page-level motion engine for the homepage:
 *  - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
 *  - declarative scroll parallax for anything with data-sy / data-sx / data-sr / data-ss
 *  - depth-based mouse parallax with a subtle 3D tilt for anything with data-depth
 * Sections add their own bespoke timelines on top via useScrollScene.
 */
export function HomeExperience({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        isDesktop: "(min-width: 768px)",
        finePointer: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { motion, isDesktop, finePointer } = context.conditions as Record<string, boolean>;
        if (!motion) return;

        // ── Smooth scroll ───────────────────────────────────────────────
        const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, autoRaf: false });
        lenisStore.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // ── Declarative scroll parallax ─────────────────────────────────
        const mobileDamp = isDesktop ? 1 : 0.55;
        el.querySelectorAll<HTMLElement>("[data-sy],[data-sx],[data-sr],[data-ss]").forEach((node) => {
          const section = node.closest("section") ?? el;
          const start = node.dataset.sstart || "top bottom";
          const fromRest = start.startsWith("top top");
          // A sticky section can't be measured reliably, so it names a following
          // element whose arrival spans the same scroll distance.
          const proxy = section instanceof HTMLElement && section.dataset.scrollProxy
            ? document.querySelector(section.dataset.scrollProxy)
            : null;
          const trigger = proxy
            ? { trigger: proxy, start: "top bottom", end: "top top" }
            : { trigger: section, start, end: "bottom top" };
          const y = parseFloat(node.dataset.sy || "0") * mobileDamp;
          const x = parseFloat(node.dataset.sx || "0") * mobileDamp;
          const r = parseFloat(node.dataset.sr || "0");
          const s = parseFloat(node.dataset.ss || "1");
          const k = fromRest ? 0 : 0.5;

          const from: gsap.TweenVars = {};
          const to: gsap.TweenVars = {
            ease: "none",
            force3D: true,
            scrollTrigger: { ...trigger, scrub: 1.2, invalidateOnRefresh: true },
          };
          // Only touch the channels in use so CSS transforms elsewhere are left alone.
          if (y) {
            from.y = () => (-y * k * window.innerHeight) / 100;
            to.y = () => (y * (1 - k) * window.innerHeight) / 100;
          }
          if (x) {
            from.x = () => (-x * k * window.innerWidth) / 100;
            to.x = () => (x * (1 - k) * window.innerWidth) / 100;
          }
          if (r) {
            from.rotation = -r * k;
            to.rotation = r * (1 - k);
          }
          if (s !== 1) {
            from.scale = 1;
            to.scale = s;
          }
          gsap.fromTo(node, from, to);
        });

        // ── Mouse parallax ──────────────────────────────────────────────
        let onMove: ((e: PointerEvent) => void) | null = null;
        if (finePointer) {
          const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]")).map((node) => {
            const depth = parseFloat(node.dataset.depth || "0");
            const opts = { duration: 1.1 + depth * 0.6, ease: "power3.out" };
            return {
              depth,
              x: gsap.quickTo(node, "x", opts),
              y: gsap.quickTo(node, "y", opts),
              rx: gsap.quickTo(node, "rotationX", opts),
              ry: gsap.quickTo(node, "rotationY", opts),
            };
          });
          onMove = (e: PointerEvent) => {
            const nx = (e.clientX / window.innerWidth) * 2 - 1;
            const ny = (e.clientY / window.innerHeight) * 2 - 1;
            for (const l of layers) {
              if (!l.depth) continue;
              l.x(nx * l.depth * 46);
              l.y(ny * l.depth * 32);
              l.ry(nx * l.depth * 14);
              l.rx(-ny * l.depth * 12);
            }
          };
          window.addEventListener("pointermove", onMove, { passive: true });
        }

        // Fonts change line heights → re-measure once they land.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          if (onMove) window.removeEventListener("pointermove", onMove);
          gsap.ticker.remove(raf);
          lenis.destroy();
          lenisStore.current = null;
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="home-root">
      {children}
    </div>
  );
}
