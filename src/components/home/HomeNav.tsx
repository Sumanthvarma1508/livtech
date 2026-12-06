"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/constants/site";
import { scrollToSection } from "./motion";
import { cn } from "@/lib/utils/cn";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/**
 * Floating pill navigation for the themed pages. On the homepage the links
 * smooth-scroll to sections; on other pages (`page`) they lead back to them.
 */
export function HomeNav({ page = false, current }: { page?: boolean; current?: string }) {
  const [active, setActive] = useState(current ?? (page ? "" : "home"));
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((s): s is HTMLElement => !!s);
    // The hero is sticky and stays "visible" under the intro, so pick the
    // last section (in page order) that currently crosses the middle band.
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const current = [...links].reverse().find((l) => visible.has(l.id));
        if (current) setActive(current.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const hrefFor = (id: string) => (page ? `/#${id}` : `#${id}`);
  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (page) return; // normal navigation back to the homepage section
    e.preventDefault();
    scrollToSection(`#${id}`);
  };
  // The CTA jumps to the brief form when we're already on the contact page.
  const ctaHref = page ? "#brief" : "/contact";
  const onCta = (e: React.MouseEvent) => {
    setOpen(false);
    if (!page) return;
    e.preventDefault();
    scrollToSection("#brief");
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-2.5 pt-3 md:px-[30px] sm:pt-4"
      >
        <nav
          className={cn(
            "flex w-full max-w-[1260px] items-center justify-between rounded-full border px-2.5 py-2 transition-all duration-500",
            compact
              ? "border-[#151310]/10 bg-[#F4EBDD]/85 shadow-[0_10px_40px_-12px_rgba(60,30,5,0.25)] backdrop-blur-md"
              : "border-transparent bg-transparent"
          )}
        >
          <a href={hrefFor("home")} onClick={go("home")} className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_4px_14px_-4px_rgba(60,30,5,0.3)] transition-transform duration-500 group-hover:rotate-[20deg]">
              <Image src="/images/logo.png" alt="" width={20} height={20} className="h-5 w-auto" />
            </span>
            <span className="font-display text-[22px] leading-none tracking-wide">{siteConfig.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={hrefFor(l.id)}
                  onClick={go(l.id)}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-300",
                    active === l.id ? "text-[#F4EBDD]" : "text-[#151310]/70 hover:text-[#151310]"
                  )}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#151310]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={ctaHref}
              onClick={onCta}
              className="group hidden items-center gap-2 rounded-full bg-[#F9821B] py-2 pl-5 pr-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#151310] transition-transform duration-300 hover:scale-[1.04] sm:flex"
            >
              Start a project
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#151310] text-[#F4EBDD] transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full bg-[#151310] md:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={cn("absolute left-0 h-[2px] w-5 bg-[#F4EBDD] transition-all duration-300", open ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-[2px] w-5 bg-[#F4EBDD] transition-all duration-300", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-[#F9821B] px-6 pb-12 md:hidden"
          >
            <ul className="border-t border-[#151310]/25">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  className="border-b border-[#151310]/25"
                >
                  <a href={hrefFor(l.id)} onClick={go(l.id)} className="font-display flex items-center justify-between py-3.5 text-[26px] leading-none tracking-wide text-[#151310]">
                    {l.label}
                    <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
                  </a>
                </motion.li>
              ))}
            </ul>
            <Link href={ctaHref} onClick={onCta} className="mt-8 inline-flex w-max rounded-full bg-[#151310] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#F4EBDD]">
              Start a project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
