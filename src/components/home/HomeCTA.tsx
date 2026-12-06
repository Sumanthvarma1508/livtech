"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FloatingObject } from "./FloatingObject";
import { useScrollScene, gsap } from "./motion";
import { siteConfig } from "@/lib/constants/site";
import { HomeFooter } from "./HomeFooter";

export function HomeCTA() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ root }) => {
    root.querySelectorAll<HTMLElement>(".cta-line").forEach((line, i) => {
      gsap.from(line.firstElementChild, {
        yPercent: 105,
        rotation: 4,
        duration: 1.3,
        delay: i * 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.querySelector(".cta-title"), start: "top 80%", toggleActions: "play none none reverse" },
      });
    });
    gsap.fromTo(
      root.querySelector(".footer-word"),
      { yPercent: 35, opacity: 0.4 },
      {
        yPercent: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: root.querySelector("footer"), start: "top bottom", end: "bottom bottom", scrub: 1 },
      }
    );
  });

  return (
    <section id="contact" ref={ref} className="scene-3d relative z-10 overflow-hidden bg-[#F4EBDD]">
      <div className="relative">
      <div className="blob blob-morph left-[20vw] top-[8%] h-[60vw] w-[60vw] bg-[#F1D6A3]/60" data-sy="-16" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1320px] flex-col items-center justify-center px-5 py-32 text-center md:px-10">
        <div className="mb-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#151310]/60">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#151310]/25 text-[10px] tracking-normal">05</span>
          Let&apos;s talk
        </div>

        <h2 className="cta-title font-display relative z-10 text-[19vw] md:text-[13vw] xl:text-[190px]">
          <span className="cta-line line-mask"><span className="block">Got an idea?</span></span>
          <span className="cta-line line-mask"><span className="block text-[#F9821B]">Let&apos;s make</span></span>
          <span className="cta-line line-mask"><span className="block">it loud.</span></span>
        </h2>

        <p className="relative z-10 mt-10 max-w-md text-lg leading-relaxed text-[#151310]/70">
          Tell us what you&apos;re building. We reply within one business day with next steps and a rough plan.
        </p>

        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="group flex items-center gap-3 rounded-full bg-[#151310] py-3 pl-7 pr-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#F4EBDD] transition-transform duration-300 hover:scale-[1.04]"
          >
            Start a project
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F9821B] text-[#151310] transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/book-consultation"
            className="rounded-full border-[1.5px] border-[#151310] px-7 py-[18px] text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-[#151310] hover:text-[#F4EBDD]"
          >
            Book a free call
          </Link>
        </div>

        <a href={`mailto:${siteConfig.email.hello}`} className="relative z-10 mt-8 text-sm font-medium text-[#151310]/70 underline decoration-[#F9821B] decoration-2 underline-offset-4 hover:text-[#151310]">
          {siteConfig.email.hello}
        </a>
      </div>

      {/* Objects framing the CTA */}
      <FloatingObject
        kind="sphere"
        className="left-[3%] top-[16%] w-[24vw] md:left-[8%] md:w-[12vw]"
        depth={0.6}
        float={{ style: "bob", duration: 8, delay: -2, amp: 20, rot: 4 }}
        scroll={{ y: -50, s: 1.15 }}
      />
      <FloatingObject
        kind="torus"
        className="right-[2%] top-[22%] z-20 w-[28vw] md:right-[7%] md:w-[14vw]"
        depth={0.85}
        float={{ style: "tilt", duration: 9.2, delay: -4, amp: 16, rot: 10 }}
        scroll={{ y: 40, r: -60 }}
      />
      <FloatingObject
        kind="cube"
        hideOnMobile
        className="bottom-[22%] left-[12%] z-20 w-[8vw]"
        depth={0.9}
        float={{ style: "sink", duration: 7.6, delay: -1.2, amp: 14, rot: 8 }}
        scroll={{ y: -70, r: 45 }}
      />
      <FloatingObject
        kind="capsule"
        className="bottom-[18%] right-[10%] z-20 w-[10vw] md:right-[16%] md:w-[4.5vw]"
        depth={1}
        float={{ style: "drift", duration: 10, delay: -5, amp: 16, rot: 16 }}
        scroll={{ y: -90, r: 120 }}
      />
      <FloatingObject
        kind="sparkle"
        hideOnMobile
        className="left-[30%] top-[12%] w-[3.5vw]"
        depth={0.5}
        float={{ style: "breathe", duration: 5.6, delay: -2.5, amp: 10, rot: 24 }}
        scroll={{ y: -30, r: 140 }}
      />

      </div>

      <HomeFooter />
    </section>
  );
}
