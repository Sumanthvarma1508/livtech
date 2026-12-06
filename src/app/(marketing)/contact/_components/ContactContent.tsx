"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactFormSection } from "../ContactFormSection";
import { siteConfig } from "@/lib/constants/site";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeNav } from "@/components/home/HomeNav";
import { HomeFooter } from "@/components/home/HomeFooter";
import { FloatingObject } from "@/components/home/FloatingObject";
import { useScrollScene, gsap, scrollToSection } from "@/components/home/motion";

const whatsapp = `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`;

const methods = [
  { Icon: Mail, label: "Email", value: siteConfig.email.hello, href: `mailto:${siteConfig.email.hello}` },
  { Icon: Phone, label: "Call", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}` },
  { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: whatsapp },
  { Icon: MapPin, label: "Studio", value: `${siteConfig.address.line1}, ${siteConfig.address.line2}` },
];

const hours = [
  { day: "Monday – Friday", time: "9 AM – 7 PM IST" },
  { day: "Saturday", time: "9 AM – 5 PM IST" },
  { day: "Sunday", time: "Closed" },
];

const stats = [
  { v: "< 2 hrs", l: "Avg. response" },
  { v: "50+", l: "Projects delivered" },
  { v: "24/7", l: "Emergency support" },
  { v: "Free", l: "First consultation" },
];

const steps = [
  { n: "01", t: "We reply", d: "Within 24 hours, a real person reads your brief and replies with first thoughts and questions." },
  { n: "02", t: "Discovery call", d: "A free 30-minute call to dig into goals, users, scope and timeline." },
  { n: "03", t: "Plan & proposal", d: "A clear roadmap with milestones, estimate and the team who'll build it." },
];

function Chars({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, w) => {
        const start = offset + words.slice(0, w).join(" ").length + (w ? 1 : 0);
        return (
          // Each word stays on one line; characters still rise one by one.
          <span key={w} className="inline-block whitespace-nowrap">
            {word.split("").map((c, k) => (
              <span key={k} className="char-rise" style={{ "--i": start + k } as React.CSSProperties}>
                {c}
              </span>
            ))}
            {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        );
      })}
    </>
  );
}

export function ContactContent() {
  const heroRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);

  useScrollScene(heroRef, ({ root }) => {
    gsap.to(root.querySelector(".ct-title"), {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1 },
    });
  });

  useScrollScene(stepsRef, ({ root }) => {
    root.querySelectorAll<HTMLElement>(".ct-step").forEach((el, i) => {
      gsap.from(el, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        delay: i * 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
      });
    });
  });

  return (
    <HomeExperience>
      <HomeNav page current="contact" />
      <div className="home-grain" aria-hidden />

      {/* ── Hero ── */}
      <section ref={heroRef} className="scene-3d relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="blob blob-morph -right-[14vw] -top-[16vw] h-[46vw] w-[46vw] bg-[#F1D6A3]/70" data-sy="14" data-sstart="top top" />
        <div className="blob blob-morph -bottom-[18vw] -left-[16vw] h-[36vw] w-[36vw] bg-[#F9821B]/85" style={{ animationDelay: "-6s" }} data-sy="-10" data-sstart="top top" />

        <FloatingObject kind="cloud" className="left-[4%] top-[18%] z-0 w-[26vw] md:left-[6%] md:top-[20%] md:w-[12vw]" depth={0.4}
          float={{ style: "bob", duration: 8, delay: -1.5, amp: 18, rot: 4 }} scroll={{ y: -40, start: "top top" }} intro={0.5} />
        <FloatingObject kind="gear" spin={40} className="right-[5%] top-[14%] z-20 w-[22vw] md:right-[9%] md:top-[18%] md:w-[10vw]" depth={0.7}
          float={{ style: "tilt", duration: 9, delay: -2, amp: 16, rot: 8 }} scroll={{ y: 30, r: 30, start: "top top" }} intro={0.65} />
        <FloatingObject kind="shield" hideOnMobile className="bottom-[14%] left-[10%] z-20 w-[5.5vw]" depth={0.85}
          float={{ style: "drift", duration: 10, delay: -4, amp: 14, rot: 10 }} scroll={{ y: -50, r: -20, start: "top top" }} intro={0.8} />
        <FloatingObject kind="tile-code" hideOnMobile className="bottom-[18%] right-[14%] z-20 w-[6vw]" depth={1}
          float={{ style: "breathe", duration: 7, delay: -2.6, amp: 16, rot: -6 }} scroll={{ y: -70, s: 1.15, start: "top top" }} intro={0.95} />
        <FloatingObject kind="sparkle" className="left-[40%] top-[17%] z-0 w-[8vw] md:left-[44%] md:w-[3.5vw]" depth={0.6}
          float={{ style: "tilt", duration: 5.4, delay: -2, amp: 10, rot: 14 }} scroll={{ y: -30, r: 120, start: "top top" }} intro={1.05} />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 text-center md:px-10">
          <p className="fade-rise mb-6 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#151310]/70 md:text-xs" style={{ animationDelay: "0.6s" }}>
            <span className="h-px w-8 bg-[#151310]/40" />
            Start a project
            <span className="h-px w-8 bg-[#151310]/40" />
          </p>
          <h1 className="ct-title font-display text-[14.5vw] leading-[0.86] md:text-[11vw] xl:text-[168px]">
            <span className="line-mask"><Chars text="Tell us what" /></span>
            <span className="line-mask text-[#F9821B]"><Chars text="you're building." offset={4} /></span>
          </h1>
          <p className="fade-rise mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[#151310]/75 md:text-xl" style={{ animationDelay: "0.9s" }}>
            Share a few details and we&apos;ll come back within 24 hours with first thoughts and next steps. No commitment.
          </p>

          <div className="fade-rise mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "1.05s" }}>
            <button
              onClick={() => scrollToSection("#brief")}
              className="group flex items-center gap-3 rounded-full bg-[#151310] py-3 pl-7 pr-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#F4EBDD] transition-transform duration-300 hover:scale-[1.04]"
            >
              Write the brief
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F9821B] text-[#151310] transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <Link
              href="/book-consultation"
              className="rounded-full border-[1.5px] border-[#151310] px-7 py-[18px] text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-[#151310] hover:text-[#F4EBDD]"
            >
              Book a free call
            </Link>
          </div>

          <ul className="fade-rise mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#151310]/10 bg-[#151310]/10 md:grid-cols-4" style={{ animationDelay: "1.2s" }}>
            {stats.map((s) => (
              <li key={s.l} className="bg-[#F4EBDD] px-4 py-5">
                <div className="font-display text-4xl text-[#151310]">{s.v}</div>
                <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#151310]/55">{s.l}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Brief form + contact sidebar ── */}
      <section id="brief" className="relative z-10 scroll-mt-28 pb-24 md:pb-32">
        <div className="mx-auto grid max-w-[1320px] items-start gap-6 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <ContactFormSection />
          </div>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="relative overflow-hidden rounded-[32px] bg-[#151310] p-7 text-[#F4EBDD] md:p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(249,130,27,0.3),transparent)]" />
              <div className="relative">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#F4EBDD]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F9821B] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F9821B]" />
                  </span>
                  We&apos;re online
                </div>
                <h3 className="font-display text-4xl">Prefer to talk?</h3>

                <ul className="mt-6 divide-y divide-[#F4EBDD]/10 border-y border-[#F4EBDD]/10">
                  {methods.map(({ Icon, label, value, href }) => {
                    const inner = (
                      <>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F9821B] text-[#151310]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4EBDD]/50">{label}</span>
                          <span className="block truncate text-[15px] text-[#F4EBDD]">{value}</span>
                        </span>
                        {href && <ArrowUpRight className="h-4 w-4 shrink-0 opacity-40 transition-all group-hover:opacity-100" />}
                      </>
                    );
                    return (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="group flex items-center gap-4 py-4 transition-colors hover:text-[#F9821B]"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 py-4">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6">
                  <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4EBDD]/50">Working hours</div>
                  <ul className="space-y-2 text-[14px]">
                    {hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span className="text-[#F4EBDD]/65">{h.day}</span>
                        <span className={h.time === "Closed" ? "text-[#F4EBDD]/40" : "text-[#F4EBDD]"}>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {[
                { href: "/book-consultation", Icon: Calendar, t: "Book a consultation", s: "30-min free discovery call" },
                { href: "/request-quote", Icon: FileText, t: "Request a quote", s: "Pricing for your project" },
              ].map(({ href, Icon, t, s }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-4 rounded-[24px] border border-[#151310]/10 bg-[#FFFAF2] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#151310]/25 hover:shadow-[0_20px_40px_-24px_rgba(60,25,0,0.4)]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F1D6A3] text-[#151310] transition-colors group-hover:bg-[#F9821B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[15px] font-semibold">{t}</span>
                    <span className="block text-[13px] text-[#151310]/55">{s}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* ── What happens next ── */}
      <section ref={stepsRef} className="relative z-10 pb-28 md:pb-40">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-[15vw] leading-[0.86] md:text-[8vw] xl:text-[120px]">
              What happens<br />
              <span className="text-[#F9821B]">next.</span>
            </h2>
            <p className="max-w-sm text-lg leading-relaxed text-[#151310]/70">
              A simple, transparent start. You&apos;ll know exactly who you&apos;re talking to and what comes next.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <article
                key={s.n}
                className={`ct-step relative overflow-hidden rounded-[28px] p-8 md:p-10 ${
                  i === 1 ? "bg-[#F9821B]" : i === 2 ? "bg-[#151310] text-[#F4EBDD]" : "bg-[#F1D6A3]"
                }`}
              >
                <span className={`font-display absolute -bottom-6 -right-2 text-[150px] leading-none ${i === 2 ? "text-[#F4EBDD]/10" : "text-[#151310]/10"}`}>
                  {s.n}
                </span>
                <span className={`text-xs font-semibold ${i === 2 ? "text-[#F9821B]" : "text-[#151310]/60"}`}>{s.n}</span>
                <h3 className="font-display mt-3 text-4xl md:text-5xl">{s.t}</h3>
                <p className={`relative mt-4 max-w-xs text-[15px] leading-relaxed ${i === 2 ? "text-[#F4EBDD]/70" : "text-[#151310]/75"}`}>{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HomeFooter />
    </HomeExperience>
  );
}
