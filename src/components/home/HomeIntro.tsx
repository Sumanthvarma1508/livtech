"use client";

import { useRef } from "react";
import { FloatingObject } from "./FloatingObject";
import { BrowserMock, PhoneMock } from "./Mockups";
import { useScrollScene, gsap } from "./motion";

const marquee = ["Web platforms", "Mobile apps", "AI products", "Cloud", "UI / UX", "Growth"];

const statement: { w: string; hl?: boolean }[] = [
  ..."We turn sharp ideas into".split(" ").map((w) => ({ w })),
  { w: "digital", hl: true },
  { w: "products", hl: true },
  ..."people actually love to use.".split(" ").map((w) => ({ w })),
];

const pillars = [
  { n: "01", t: "Strategy", d: "Workshops, research and a roadmap that ties every screen to a business goal." },
  { n: "02", t: "Design", d: "Brand-led UI/UX systems with motion and detail people remember." },
  { n: "03", t: "Engineering", d: "Next.js, Flutter, cloud and AI — built fast, built to last." },
  { n: "04", t: "Growth", d: "SEO, analytics and iteration long after launch day." },
];

const stats = [
  { v: "50+", l: "Projects delivered" },
  { v: "45+", l: "Happy clients" },
  { v: "99%", l: "Client retention" },
];

export function HomeIntro() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ root }) => {
    // Word-by-word ink-in of the statement, tied to scroll.
    gsap.fromTo(
      root.querySelectorAll(".stmt-word"),
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: root.querySelector(".stmt"), start: "top 80%", end: "bottom 45%", scrub: 1 },
      }
    );

    // Image composition: panel unmasks, phone rises over it.
    const comp = root.querySelector(".intro-comp");
    gsap.fromTo(
      root.querySelector(".intro-panel"),
      { clipPath: "inset(18% 12% 18% 12% round 40px)", scale: 1.12 },
      {
        clipPath: "inset(0% 0% 0% 0% round 32px)",
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: comp, start: "top 90%", end: "center 55%", scrub: 1 },
      }
    );
    gsap.fromTo(
      root.querySelector(".intro-phone"),
      { yPercent: 40, rotation: -14 },
      {
        yPercent: -8,
        rotation: -6,
        ease: "none",
        scrollTrigger: { trigger: comp, start: "top bottom", end: "bottom top", scrub: 1.2 },
      }
    );

    // Pillar rows slide in one after another.
    root.querySelectorAll<HTMLElement>(".pillar").forEach((row) => {
      gsap.from(row, {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: row, start: "top 92%", toggleActions: "play none none reverse" },
      });
    });
  });

  return (
    <section id="about" ref={ref} className="scene-3d relative z-10 rounded-t-[36px] bg-[#F4EBDD] pb-24 shadow-[0_-30px_80px_-20px_rgba(60,25,0,0.25)] md:rounded-t-[56px] md:pb-40">
      {/* Marquee band that slides with the scroll */}
      <div className="relative overflow-hidden pb-6 pt-10">
        <div className="bg-[#F9821B] py-4 md:py-5">
          <div data-sx="-12">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {marquee.map((m) => (
                  <span key={m} className="font-display flex items-center whitespace-nowrap px-6 text-4xl text-[#151310] md:text-6xl">
                    {m}
                    <svg viewBox="0 0 20 20" className="ml-12 h-6 w-6 fill-[#151310] md:h-8 md:w-8">
                      <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" />
                    </svg>
                  </span>
                ))}
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-20 md:px-10 md:pt-32">
        <div className="mb-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#151310]/60">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#151310]/25 text-[10px] tracking-normal">01</span>
          The studio
        </div>

        {/* Editorial statement */}
        <p className="stmt font-display max-w-[16ch] text-[13vw] leading-[0.92] md:text-[7.4vw] xl:text-[104px]">
          {statement.map((s, i) => (
            <span key={i} className={`stmt-word inline-block pr-[0.22em] ${s.hl ? "text-[#F9821B]" : ""}`}>
              {s.w}
            </span>
          ))}
        </p>

        <div className="mt-20 grid items-start gap-16 md:mt-32 md:grid-cols-12 md:gap-10">
          {/* Composition */}
          <div className="intro-comp relative md:col-span-7">
            <div className="intro-panel relative aspect-[5/4] overflow-hidden rounded-[32px] bg-[#151310]">
              <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#F9821B]/90 blur-[2px]" />
              <div className="absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-[#F1D6A3]/15" />
              <BrowserMock tone="ink" className="absolute left-[8%] top-[12%] w-[78%]" />
            </div>
            <div className="intro-phone absolute -bottom-10 -left-2 w-[34%] md:-left-10 md:w-[30%]">
              <PhoneMock className="aspect-[9/18]" />
            </div>

            {/* Objects that continue the hero composition */}
            <FloatingObject
              kind="sphere"
              className="-right-4 -top-12 z-20 w-[22vw] md:-right-10 md:-top-20 md:w-[11vw]"
              depth={0.7}
              float={{ style: "bob", duration: 7.6, delay: -2.2, amp: 18, rot: 4 }}
              scroll={{ y: -45, x: -4 }}
            />
            <FloatingObject
              kind="capsule"
              hideOnMobile
              className="-bottom-16 right-[18%] z-20 w-[4.5vw]"
              depth={0.9}
              float={{ style: "tilt", duration: 8.6, delay: -4, amp: 14, rot: 18 }}
              scroll={{ y: -70, r: 90 }}
            />
          </div>

          {/* Copy + pillars */}
          <div className="md:col-span-5 md:pt-6">
            <p className="max-w-md text-lg leading-relaxed text-[#151310]/75 md:text-xl">
              Livtech is a product studio for startups, enterprises and institutions. Strategy, design and
              engineering live under one roof, so ideas ship fast and keep their edge.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-y border-[#151310]/15 py-6">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="font-display text-5xl text-[#151310] md:text-6xl">{s.v}</div>
                  <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#151310]/60">{s.l}</div>
                </div>
              ))}
            </div>

            <ul className="mt-6">
              {pillars.map((p) => (
                <li
                  key={p.n}
                  className="pillar group relative overflow-hidden border-b border-[#151310]/15 py-5"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#F9821B] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100" />
                  <div className="relative flex items-baseline gap-5 px-1 transition-transform duration-500 group-hover:translate-x-3">
                    <span className="text-xs font-semibold text-[#151310]/50">{p.n}</span>
                    <div>
                      <h3 className="font-display text-3xl md:text-4xl">{p.t}</h3>
                      <p className="mt-1 max-h-0 overflow-hidden text-sm text-[#151310]/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 max-md:max-h-20 max-md:opacity-100">
                        {p.d}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
