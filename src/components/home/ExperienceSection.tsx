"use client";

import { useRef } from "react";
import { FloatingObject } from "./FloatingObject";
import { Object3D } from "./Object3D";
import { BrowserMock, DashboardMock, PhoneMock } from "./Mockups";
import { useScrollScene, gsap } from "./motion";

const steps = [
  {
    n: "01",
    t: "Discover",
    d: "We map users, goals and constraints in focused workshops, then agree on what success looks like.",
    tone: "bg-[#F9821B]",
  },
  {
    n: "02",
    t: "Design & build",
    d: "Weekly demos, real code from week one, and a design system that keeps every screen consistent.",
    tone: "bg-[#F1D6A3]",
  },
  {
    n: "03",
    t: "Launch & scale",
    d: "Zero-drama releases, monitoring and a growth roadmap. We stay on as your product team.",
    tone: "bg-[#F4EBDD]",
  },
];

export function HomeExperienceSection() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ root }) => {
    const stage = root.querySelector(".xp-stage");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: stage, start: "top top", end: "bottom bottom", scrub: 1 },
    });
    tl.fromTo(
      root.querySelector(".xp-panel"),
      { clipPath: "inset(22% 26% 22% 26% round 48px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }
    )
      .fromTo(root.querySelector(".xp-panel-inner"), { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
      .fromTo(root.querySelector(".xp-word-1"), { xPercent: 8 }, { xPercent: -30, duration: 1.4 }, 0)
      .fromTo(root.querySelector(".xp-word-2"), { xPercent: -30 }, { xPercent: 6, duration: 1.4 }, 0)
      .fromTo(root.querySelector(".xp-browser"), { yPercent: 40, rotation: 6 }, { yPercent: 0, rotation: -2, duration: 1 }, 0.1)
      .fromTo(root.querySelector(".xp-phone"), { yPercent: 70, rotation: -16 }, { yPercent: 0, rotation: 8, duration: 1 }, 0.2)
      .fromTo(root.querySelector(".xp-dash"), { yPercent: 90, rotation: 10 }, { yPercent: 0, rotation: 3, duration: 1 }, 0.3)
      .fromTo(root.querySelector(".xp-caption"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.9);

    // Step cards: image reveals from the bottom edge.
    root.querySelectorAll<HTMLElement>(".xp-step").forEach((step, i) => {
      gsap.fromTo(
        step.querySelector(".xp-step-media"),
        { clipPath: "inset(100% 0% 0% 0% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.4,
          delay: i * 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: step, start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
      gsap.from(step.querySelector(".xp-step-copy"), {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.15 + i * 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: step, start: "top 85%", toggleActions: "play none none reverse" },
      });
    });
  });

  return (
    <section id="experience" ref={ref} className="scene-3d relative z-10 bg-[#151310] text-[#F4EBDD]">
      {/* Sticky cinematic stage */}
      <div className="xp-stage relative h-[260vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0 flex flex-col justify-center gap-[4vh] overflow-hidden">
            <div className="xp-word-1 font-display whitespace-nowrap text-[26vw] text-[#F4EBDD]/[0.07] md:text-[19vw]">
              Crafted to feel
            </div>
            <div className="xp-word-2 font-display text-outline-cream whitespace-nowrap text-[26vw] opacity-30 md:text-[19vw]">
              Built to perform
            </div>
          </div>

          <div className="xp-panel absolute inset-0 overflow-hidden bg-[#F9821B]">
            <div className="xp-panel-inner absolute inset-0">
              <div className="blob blob-morph left-[-10%] top-[-20%] h-[70vh] w-[70vh] bg-[#FFB066]/60" />
              <div className="blob blob-morph bottom-[-30%] right-[-10%] h-[80vh] w-[80vh] bg-[#C9520A]/40" style={{ animationDelay: "-8s" }} />

              <div className="absolute inset-0 mx-auto max-w-[1320px]">
                <div className="xp-browser absolute left-[6%] top-[18%] w-[64%] md:left-[10%] md:w-[46%]">
                  <BrowserMock />
                </div>
                <div className="xp-phone absolute right-[6%] top-[14%] w-[34%] md:right-[30%] md:top-[30%] md:w-[15%]">
                  <PhoneMock className="aspect-[9/18]" />
                </div>
                <div className="xp-dash absolute bottom-[30%] right-[4%] w-[62%] md:bottom-auto md:right-[7%] md:top-[36%] md:w-[25%]">
                  <DashboardMock />
                </div>
              </div>

              <FloatingObject
                kind="torus"
                className="left-[52%] top-[6%] z-20 w-[30vw] md:w-[13vw]"
                depth={0.8}
                float={{ style: "tilt", duration: 8.4, delay: -2, amp: 16, rot: 10 }}
                scroll={{ y: 30, r: 80 }}
                shadow={false}
              />
              <FloatingObject
                kind="sphere-ink"
                className="left-[4%] top-[10%] z-20 w-[16vw] md:left-[3%] md:top-[16%] md:w-[7vw]"
                depth={0.6}
                float={{ style: "bob", duration: 7, delay: -1, amp: 18, rot: 0 }}
                scroll={{ y: -40 }}
                shadow={false}
              />
              <FloatingObject
                kind="cursor"
                hideOnMobile
                className="left-[44%] top-[56%] z-20 w-[5vw]"
                depth={1}
                float={{ style: "drift", duration: 6, delay: -3, amp: 14, rot: -8 }}
                scroll={{ y: -60, x: 10 }}
                shadow={false}
              />

              <div className="xp-caption absolute inset-x-0 bottom-6 mx-auto flex max-w-[1320px] items-end justify-between gap-6 px-5 text-[#151310] md:bottom-10 md:px-10">
                <h2 className="font-display text-[15vw] leading-[0.85] md:text-[8vw]">
                  The Livtech<br />experience
                </h2>
                <p className="hidden max-w-xs text-base font-medium leading-snug md:block">
                  Every launch is a full product experience: brand, interface, engineering and the motion that ties it together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="relative mx-auto max-w-[1320px] px-5 py-28 md:px-10 md:py-40">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-8 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#F4EBDD]/60">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#F4EBDD]/25 text-[10px] tracking-normal">04</span>
              How it works
            </div>
            <h3 className="font-display text-[16vw] md:text-[9vw] xl:text-[130px]">
              Three steps.<br />
              <span className="text-[#F9821B]">Zero guesswork.</span>
            </h3>
          </div>
          <div className="relative aspect-square w-[24vw] md:w-[10vw]">
          <FloatingObject
            kind="sparkle"
            className="inset-0 w-full"
            depth={0.7}
            float={{ style: "breathe", duration: 7, delay: -2, amp: 14, rot: 25 }}
            scroll={{ r: 180, y: -20 }}
            shadow={false}
          />
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <article key={s.n} className="xp-step">
              <div className={`xp-step-media relative aspect-[4/3.4] overflow-hidden rounded-[24px] ${s.tone}`}>
                <span className="font-display absolute -bottom-[0.18em] -right-2 text-[44vw] leading-none text-[#151310]/10 md:text-[17vw]">{s.n}</span>
                <div className="absolute left-[14%] top-[16%] w-[42%]">
                  <div className="fo-float fo-bob" style={{ "--fo-dur": `${6 + i}s`, "--fo-amp": "12px", "--fo-rot": "8deg", "--fo-delay": `-${i * 1.3}s` } as React.CSSProperties}>
                    <FloatingIcon i={i} />
                  </div>
                </div>
              </div>
              <div className="xp-step-copy mt-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#F9821B]">{s.n}</span>
                  <h4 className="font-display text-4xl md:text-5xl">{s.t}</h4>
                </div>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#F4EBDD]/65">{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingIcon({ i }: { i: number }) {
  const kinds = ["sphere-ink", "tile-code", "capsule"] as const;
  return (
    <div className={i === 2 ? "mx-auto w-[45%]" : ""}>
      <Object3D kind={kinds[i]} />
    </div>
  );
}
