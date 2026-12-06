"use client";

import { useRef } from "react";
import {
  siJavascript, siTypescript, siReact, siNextdotjs, siVuedotjs, siAngular, siHtml5, siCss,
  siTailwindcss, siSass, siThreedotjs, siGreensock, siFramer, siFigma, siRedux, siVite,
  siFlutter, siDart, siSwift, siKotlin, siAndroid, siNodedotjs, siPython, siDjango, siFastapi,
  siNestjs, siExpress, siOpenjdk, siSpringboot, siDotnet, siPhp, siLaravel,
  siPostgresql, siMysql, siMongodb, siRedis, siFirebase, siSupabase, siPrisma, siGraphql,
  siGooglecloud, siDocker, siKubernetes, siVercel, siTensorflow, siPytorch, siLangchain,
  siHuggingface, siGit, siGithub, siTerraform, siLinux,
} from "simple-icons";
import { siAws, siAzure } from "@/components/shared/TechIcon";
import { useScrollScene, gsap } from "./motion";

type Icon = { path: string; hex: string; title: string };
type Tech = { name: string; icon: Icon };

const t = (name: string, icon: Icon): Tech => ({ name, icon });

const rows: Tech[][] = [
  [
    t("JavaScript", siJavascript), t("TypeScript", siTypescript), t("React", siReact), t("Next.js", siNextdotjs),
    t("Vue.js", siVuedotjs), t("Angular", siAngular), t("HTML5", siHtml5), t("CSS", siCss),
    t("Tailwind CSS", siTailwindcss), t("Sass", siSass), t("Three.js", siThreedotjs), t("GSAP", siGreensock),
    t("Framer", siFramer), t("Figma", siFigma), t("Redux", siRedux), t("Vite", siVite),
  ],
  [
    t("Flutter", siFlutter), t("Dart", siDart), t("Swift", siSwift), t("Kotlin", siKotlin),
    t("Android", siAndroid), t("Node.js", siNodedotjs), t("Python", siPython), t("Django", siDjango),
    t("FastAPI", siFastapi), t("NestJS", siNestjs), t("Express", siExpress), t("Java", siOpenjdk),
    t("Spring Boot", siSpringboot), t(".NET", siDotnet), t("PHP", siPhp), t("Laravel", siLaravel),
  ],
  [
    t("PostgreSQL", siPostgresql), t("MySQL", siMysql), t("MongoDB", siMongodb), t("Redis", siRedis),
    t("Firebase", siFirebase), t("Supabase", siSupabase), t("Prisma", siPrisma), t("GraphQL", siGraphql),
    t("AWS", siAws), t("Azure", siAzure), t("Google Cloud", siGooglecloud), t("Docker", siDocker),
    t("Kubernetes", siKubernetes), t("Vercel", siVercel), t("TensorFlow", siTensorflow), t("PyTorch", siPytorch),
    t("LangChain", siLangchain), t("Hugging Face", siHuggingface), t("Git", siGit), t("GitHub", siGithub),
    t("Terraform", siTerraform), t("Linux", siLinux),
  ],
];

/** Light brand colours (JS yellow, React cyan…) sit on an ink tile; dark ones on white. */
function isLight(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
}

function Logo({ icon, className }: { icon: Icon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={`#${icon.hex}`} aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

function Chip({ tech }: { tech: Tech }) {
  const dark = isLight(tech.icon.hex);
  return (
    <div className="group flex shrink-0 items-center gap-3 rounded-full border border-[#151310]/10 bg-[#FFFAF2]/80 py-2 pl-2 pr-6 shadow-[0_10px_30px_-18px_rgba(60,25,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#151310]/25 hover:bg-white">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${dark ? "bg-[#151310]" : "bg-white ring-1 ring-[#151310]/10"}`}>
        <Logo icon={tech.icon} className="h-[22px] w-[22px] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
      </span>
      <span className="whitespace-nowrap text-[15px] font-semibold text-[#151310] md:text-base">{tech.name}</span>
    </div>
  );
}

function Row({ items, reverse, speed, drift }: { items: Tech[]; reverse?: boolean; speed: number; drift: number }) {
  return (
    <div data-sx={drift}>
      <div className={`marquee-track marquee-hover-pause py-1.5 ${reverse ? "reverse" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 gap-3 pr-3" aria-hidden={k === 1}>
            {items.map((tech) => (
              <Chip key={tech.name} tech={tech} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeStack() {
  const ref = useRef<HTMLElement>(null);
  const count = rows.flat().length;

  useScrollScene(ref, ({ root }) => {
    gsap.from(root.querySelectorAll(".stack-line > span"), {
      yPercent: 105,
      duration: 1.3,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: root.querySelector(".stack-title"), start: "top 85%", toggleActions: "play none none reverse" },
    });
  });

  return (
    <section id="stack" ref={ref} className="scene-3d relative z-10 overflow-hidden bg-[#F4EBDD] pb-24 pt-10 md:pb-36 md:pt-16">
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-8 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#151310]/60">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#151310]/25 text-[10px] tracking-normal">03</span>
          Our tech stack
        </div>

        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="stack-title font-display text-[19vw] md:text-[11vw] xl:text-[160px]">
            <span className="stack-line line-mask"><span className="block">Built with</span></span>
            <span className="stack-line line-mask"><span className="block text-[#F9821B]">the best.</span></span>
          </h2>
          <p className="max-w-[493px] text-lg leading-relaxed text-[#151310]/70 md:pb-4 md:text-xl">
            {count}+ technologies across web, mobile, cloud and AI. We pick the right tools for each product, never the
            other way round.
          </p>
        </div>
      </div>

      {/* Logo marquee */}
      <div
        className="relative mt-16 space-y-3 md:mt-24"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)" }}
      >
        <Row items={rows[0]} speed={55} drift={-8} />
        <Row items={rows[1]} speed={62} drift={8} reverse />
        <Row items={rows[2]} speed={70} drift={-8} />
      </div>
    </section>
  );
}
