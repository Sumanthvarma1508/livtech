"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FloatingObject } from "./FloatingObject";
import { Object3D, type ObjectKind } from "./Object3D";
import { BrowserMock, ChatMock, DashboardMock, PhoneMock } from "./Mockups";
import { useScrollScene, gsap } from "./motion";
import { cn } from "@/lib/utils/cn";

type Product = {
  n: string;
  title: string;
  tags: string[];
  desc: string;
  href: string;
  bg: string;
  object: ObjectKind;
  visual: "browser" | "phone" | "chat" | "dashboard";
  aspect: string;
};

const products: Product[] = [
  {
    n: "01",
    title: "Web platforms",
    tags: ["Next.js", "E-commerce", "CMS"],
    desc: "Fast, search-friendly websites and web apps that turn visitors into customers.",
    href: "/services/website-development",
    bg: "bg-[#F9821B]",
    object: "sphere-cream",
    visual: "browser",
    aspect: "aspect-[4/3.3]",
  },
  {
    n: "02",
    title: "Mobile apps",
    tags: ["iOS", "Android", "Flutter"],
    desc: "Native-feeling apps people open every day, shipped to both stores.",
    href: "/services/mobile-app-development",
    bg: "bg-[#151310]",
    object: "torus",
    visual: "phone",
    aspect: "aspect-[4/5]",
  },
  {
    n: "03",
    title: "AI solutions",
    tags: ["Assistants", "Automation", "RAG"],
    desc: "Copilots, chatbots and automations wired into the tools your team already uses.",
    href: "/services/ai-solutions",
    bg: "bg-[#F1D6A3]",
    object: "tile-ai",
    visual: "chat",
    aspect: "aspect-[4/5]",
  },
  {
    n: "04",
    title: "Cloud & data",
    tags: ["AWS", "DevOps", "Dashboards"],
    desc: "Scalable infrastructure and live dashboards that keep every decision informed.",
    href: "/services/cloud-solutions",
    bg: "bg-[#E9DAC1]",
    object: "cube",
    visual: "dashboard",
    aspect: "aspect-[4/3.3]",
  },
];

function Visual({ kind }: { kind: Product["visual"] }) {
  switch (kind) {
    case "browser":
      return <BrowserMock className="absolute left-[10%] top-[16%] w-[80%]" />;
    case "phone":
      return <PhoneMock className="absolute left-1/2 top-[12%] aspect-[9/18] w-[46%] -translate-x-1/2" />;
    case "chat":
      return <ChatMock className="absolute left-[12%] top-1/2 w-[76%] -translate-y-1/2" />;
    case "dashboard":
      return <DashboardMock className="absolute left-[19%] top-[12%] w-[62%]" />;
  }
}

function ProductCard({ p }: { p: Product }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 160, damping: 18 });
  const ox = useSpring(useTransform(mx, [-0.5, 0.5], [-26, 26]), { stiffness: 120, damping: 16 });
  const oy = useSpring(useTransform(my, [-0.5, 0.5], [-20, 20]), { stiffness: 120, damping: 16 });
  const glareX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.35), transparent 55%)`;

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const dark = p.bg.includes("151310");

  return (
    <Link href={p.href} onPointerMove={onMove} onPointerLeave={onLeave} className="product-card group block [perspective:1100px]">
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={cn("relative overflow-hidden rounded-[30px]", p.bg, p.aspect)}
      >
        <div className="product-visual absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]">
          <Visual kind={p.visual} />
        </div>
        <motion.div
          style={{ x: ox, y: oy }}
          className="absolute right-[4%] top-[3%] z-10 w-[15%] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-4 group-hover:rotate-12 group-hover:scale-110"
        >
          <div className="drop-shadow-[0_24px_24px_rgba(60,25,0,0.35)]">
            <div className="fo-float fo-bob" style={{ "--fo-dur": "6s", "--fo-amp": "10px", "--fo-rot": "6deg" } as React.CSSProperties}>
              <Object3D kind={p.object} />
            </div>
          </div>
        </motion.div>
        <motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className={cn("font-display absolute left-6 top-5 text-2xl", dark ? "text-[#F4EBDD]/80" : "text-[#151310]/70")}>{p.n}</span>
      </motion.div>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-[#151310]/20 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#151310]/70">
                {t}
              </span>
            ))}
          </div>
          <h3 className="font-display text-5xl md:text-6xl">{p.title}</h3>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#151310]/70">{p.desc}</p>
        </div>
        <span className="mt-1 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#151310]/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#F9821B] group-hover:bg-[#F9821B]">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}

export function HomeProducts() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ root, isDesktop }) => {
    // Heading lines slide in from opposite sides.
    gsap.fromTo(root.querySelector(".prod-l1"), { xPercent: -18 }, {
      xPercent: 0, ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "top 25%", scrub: 1 },
    });
    gsap.fromTo(root.querySelector(".prod-l2"), { xPercent: 22 }, {
      xPercent: 0, ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "top 25%", scrub: 1 },
    });

    // Cards rise into place; the two columns travel at different speeds.
    root.querySelectorAll<HTMLElement>(".product-slot").forEach((slot) => {
      gsap.from(slot, {
        y: 120, opacity: 0, rotation: slot.dataset.side === "r" ? 3 : -3,
        duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: slot, start: "top 92%", toggleActions: "play none none reverse" },
      });
    });
    if (isDesktop) {
      gsap.to(root.querySelector(".prod-col-r"), {
        y: -160, ease: "none",
        scrollTrigger: { trigger: root.querySelector(".prod-grid"), start: "top bottom", end: "bottom top", scrub: 1.2 },
      });
    }
  });

  return (
    <section id="products" ref={ref} className="scene-3d relative z-10 overflow-hidden bg-[#F4EBDD] pb-20 pt-20 md:pb-24 md:pt-24">
      <div
        className="blob blob-morph -right-[20vw] top-[18%] h-[42vw] w-[42vw] bg-[#F1D6A3]/55"
        data-sy="-20"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-8 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#151310]/60">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#151310]/25 text-[10px] tracking-normal">02</span>
          What we build
        </div>

        <div className="relative">
        <h2 className="font-display text-[22vw] md:text-[15vw] xl:text-[210px]">
          <span className="prod-l1 block">What we</span>
          <span className="prod-l2 block pl-[12vw] text-[#F9821B] md:pl-[22vw]">
            ship<span className="text-[#151310]">.</span>
          </span>
        </h2>
          <FloatingObject
            kind="cone"
            className="left-[4%] top-[48%] w-[16vw] md:left-[6%] md:top-[44%] md:w-[9vw]"
            depth={0.6}
            float={{ style: "tilt", duration: 8, delay: -1.5, amp: 14, rot: 10 }}
            scroll={{ y: -40, r: -25 }}
          />
          <FloatingObject
            kind="sparkle"
            className="right-[6%] top-[4%] w-[12vw] md:right-[14%] md:w-[6vw]"
            depth={0.8}
            float={{ style: "breathe", duration: 6.2, delay: -2.4, amp: 12, rot: 20 }}
            scroll={{ y: -30, r: 160 }}
          />
        </div>

        <p className="mt-8 max-w-[493px] text-lg leading-relaxed text-[#151310]/70 md:ml-auto md:mt-0 md:text-xl">
          Four product practices, one team. Pick one, or let us run the full stack from first sketch to
          scale.
        </p>

        <div className="prod-grid mt-20 flex flex-col gap-20 md:mt-28 md:flex-row md:gap-[5%]">
          <div className="flex flex-col gap-20 md:w-[57%] md:gap-32">
            {[products[0], products[2]].map((p) => (
              <div key={p.n} className="product-slot" data-side="l">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
          <div className="prod-col-r flex flex-col gap-20 md:w-[38%] md:gap-32 md:pt-56">
            {[products[1], products[3]].map((p) => (
              <div key={p.n} className="product-slot" data-side="r">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <FloatingObject
        kind="coin"
        hideOnMobile
        className="left-[44%] top-[52%] z-20 w-[5vw]"
        depth={0.7}
        float={{ style: "drift", duration: 9.5, delay: -3, amp: 16, rot: 18 }}
        scroll={{ y: -90, r: 60 }}
      />
    </section>
  );
}
