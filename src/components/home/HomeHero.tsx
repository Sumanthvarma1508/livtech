"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FloatingObject } from "./FloatingObject";
import { useScrollScene, gsap, scrollToSection } from "./motion";

function Chars({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="char-rise" style={{ "--i": i + offset } as React.CSSProperties}>
          {c}
        </span>
      ))}
    </>
  );
}

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ root }) => {
    // The hero is sticky, so timing comes from the intro sliding over it.
    // (Pass the element: selector strings resolve inside this section's scope.)
    const about = document.getElementById("about");
    if (!about) return;
    // Heading settles back and the hero dims as the intro section slides over it.
    gsap.to(root.querySelector(".hero-title"), {
      yPercent: 18,
      scale: 0.88,
      ease: "none",
      scrollTrigger: { trigger: about, start: "top bottom", end: "top top", scrub: 1 },
    });
    gsap.to(root.querySelectorAll(".hero-fade"), {
      opacity: 0,
      y: -40,
      ease: "none",
      scrollTrigger: { trigger: about, start: "top bottom", end: "top 55%", scrub: 1 },
    });
  });

  return (
    <section
      id="home"
      ref={ref}
      data-scroll-proxy="#about"
      className="scene-3d relative isolate h-[100svh] min-h-[620px] overflow-hidden"
    >
      {/* ── Organic background shapes (slowest layer) ── */}
      <div
        className="blob blob-morph -right-[12vw] -top-[18vw] h-[52vw] w-[52vw] bg-[#F1D6A3]/70"
        data-sy="14"
        data-sstart="top top"
      />
      <div
        className="blob blob-morph -bottom-[22vw] -left-[14vw] h-[46vw] w-[46vw] bg-[#F9821B]/90"
        style={{ animationDelay: "-6s" }}
        data-sy="-10"
        data-sr="-12"
        data-sstart="top top"
      />
      <div
        className="blob left-[38%] top-[58%] h-[18vw] w-[18vw] rounded-full border-[1.5px] border-[#151310]/15"
        data-sy="24"
        data-ss="1.4"
        data-sstart="top top"
      />

      {/* ── Back layer objects (behind the heading) ── */}
      <FloatingObject
        kind="cloud"
        className="left-[5%] top-[13%] z-0 w-[22vw] md:left-[6%] md:top-[17%] md:w-[17vw]"
        depth={0.35}
        float={{ style: "bob", duration: 8.2, delay: -1.4, amp: 22, rot: 4 }}
        scroll={{ y: -45, s: 0.75, start: "top top" }}
        intro={0.5}
      />
      <FloatingObject
        kind="database"
        className="left-[74%] top-[71%] z-20 w-[10vw] md:left-[17%] md:top-[43%] md:w-[6.5vw]"
        depth={0.45}
        float={{ style: "sink", duration: 9.4, delay: -3.1, amp: 16, rot: 7 }}
        scroll={{ y: 55, r: 35, start: "top top" }}
        intro={0.75}
      />
      <FloatingObject
        kind="sparkle"
        className="left-[44%] top-[12%] z-0 w-[7vw] md:left-[42%] md:top-[13%] md:w-[4vw]"
        depth={0.6}
        float={{ style: "tilt", duration: 5.4, delay: -2, amp: 10, rot: 14 }}
        scroll={{ y: -35, r: 120, start: "top top" }}
        intro={0.95}
      />
      <FloatingObject
        kind="tile-terminal"
        hideOnMobile
        className="right-[3.5%] top-[54%] z-0 w-[5vw]"
        depth={0.3}
        float={{ style: "drift", duration: 12, delay: -5, amp: 14, rot: 0 }}
        scroll={{ y: -20, x: 6, start: "top top" }}
        intro={1.1}
      />

      {/* ── Heading ── */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        <div className="hero-fade mb-[2.5vh]">
          <p className="fade-rise flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#151310]/70 md:text-xs" style={{ animationDelay: "0.9s" }}>
            <span className="h-px w-8 bg-[#151310]/40" />
            <span>
              Digital product studio<span className="max-md:hidden"> · Hyderabad</span>
            </span>
            <span className="h-px w-8 bg-[#151310]/40" />
          </p>
        </div>
        <h1 className="hero-title font-display select-none text-center text-[33vw] text-[#151310] will-change-transform md:text-[22vw]">
          <span className="line-mask" data-sx="-9" data-sstart="top top">
            <Chars text="BUILD" />
          </span>
          <span className="line-mask text-[#F9821B]" data-sx="9" data-sstart="top top">
            <Chars text="BOLDER" offset={3} />
          </span>
          <span className="sr-only"> — websites, apps and AI products by Livtech</span>
        </h1>
      </div>

      {/* ── Front layer objects (overlap the heading) ── */}
      <FloatingObject
        kind="gear"
        spin={40}
        className="right-[6%] top-[12%] z-20 w-[18vw] md:right-[8%] md:top-[12%] md:w-[13vw]"
        depth={0.7}
        float={{ style: "tilt", duration: 9, delay: -0.8, amp: 18, rot: 8 }}
        scroll={{ y: 34, x: 10, r: 38, start: "top top" }}
        intro={0.6}
      />
      <FloatingObject
        kind="tile-code"
        className="right-[30%] top-[22%] z-20 w-[13vw] md:right-[23%] md:top-[46%] md:w-[10vw]"
        depth={1}
        float={{ style: "breathe", duration: 7.2, delay: -2.6, amp: 20, rot: -6 }}
        scroll={{ y: -85, s: 1.3, r: -14, start: "top top" }}
        intro={0.85}
      />
      <FloatingObject
        kind="phone"
        className="bottom-[16%] left-[10%] z-20 w-[9vw] md:bottom-[15%] md:left-[15%] md:w-[6vw]"
        depth={0.85}
        float={{ style: "drift", duration: 10.5, delay: -4.2, amp: 18, rot: 12 }}
        scroll={{ y: -60, r: -70, start: "top top" }}
        intro={1}
      />
      <FloatingObject
        kind="cursor"
        hideOnMobile
        className="bottom-[11%] right-[11%] z-20 w-[7.5vw]"
        depth={0.9}
        float={{ style: "bob", duration: 6.4, delay: -1.1, amp: 14, rot: -5 }}
        scroll={{ y: -40, x: 18, r: 20, start: "top top" }}
        intro={1.15}
      />
      <FloatingObject
        kind="chip"
        className="bottom-[19%] right-[44%] z-20 w-[10vw] md:bottom-[21%] md:right-[37%] md:w-[6vw]"
        depth={0.75}
        float={{ style: "sink", duration: 7.8, delay: -3.6, amp: 12, rot: 0 }}
        scroll={{ y: -120, start: "top top" }}
        intro={1.25}
      />
      <FloatingObject
        kind="shield"
        hideOnMobile
        className="bottom-[33%] left-[3%] z-20 w-[6vw]"
        depth={0.55}
        float={{ style: "tilt", duration: 8.8, delay: -6, amp: 12, rot: 16 }}
        scroll={{ y: 40, x: -8, r: -50, start: "top top" }}
        intro={1.35}
      />

      {/* ── Footer row ── */}
      <div className="hero-fade absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1320px] items-end justify-between gap-6 pb-6 pl-5 pr-20 md:px-10 md:pb-8">
        <p className="fade-rise max-w-[290px] text-sm leading-snug text-[#151310]/80 md:text-[15px]" style={{ animationDelay: "1.2s" }}>
          Websites, apps &amp; AI products engineered for brands that refuse to blend in.
        </p>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
        <button
          onClick={() => scrollToSection("#about")}
          className="fade-rise flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#151310]/70"
          style={{ animationDelay: "1.4s" }}
          aria-label="Scroll to next section"
        >
          <span className="relative flex h-10 w-6 justify-center rounded-full border-[1.5px] border-[#151310]/40 pt-2">
            <span className="scroll-dot block h-1.5 w-1.5 rounded-full bg-[#F9821B]" />
          </span>
          Scroll
        </button>
        </div>

        <Link
          href="/contact"
          className="fade-rise group relative grid h-24 w-24 shrink-0 place-items-center rounded-full bg-[#151310] text-center text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] text-[#F4EBDD] transition-transform duration-500 hover:scale-110 md:h-28 md:w-28"
          style={{ animationDelay: "1.3s" }}
        >
          <span>
            Start a<br />project
          </span>
          <span className="absolute -right-1 -top-1 grid h-9 w-9 place-items-center rounded-full bg-[#F9821B] text-[#151310] transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
