"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/constants/site";
import { scrollToTop } from "./motion";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web platforms", href: "/services/website-development" },
      { label: "Mobile apps", href: "/services/mobile-app-development" },
      { label: "AI solutions", href: "/services/ai-solutions" },
      { label: "Cloud & data", href: "/services/cloud-solutions" },
    ],
  },
];

const legal = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "FAQ", href: "/faq" },
];

const icon = "h-[18px] w-[18px]";
const socials = [
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={icon}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={icon}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "X",
    href: siteConfig.social.twitter,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={icon}>
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: siteConfig.social.github,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={icon}>
        <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z" />
      </svg>
    ),
  },
];

/**
 * Exact ink bounds of "LIVTECH" in Anton at 1000px (measured), so the
 * wordmark spans the content column edge to edge at every screen size.
 */
const WORD_BOX = "38.09 -867.19 2797.36 875";

export function HomeFooter() {
  const tel = siteConfig.phone.replace(/[^+\d]/g, "");
  const contact = [
    { label: "Email", value: siteConfig.email.hello, href: `mailto:${siteConfig.email.hello}` },
    { label: "Phone", value: siteConfig.phone, href: `tel:${tel}` },
    { label: "Studio", value: `${siteConfig.address.line1}, ${siteConfig.address.line2}` },
    { label: "Hours", value: siteConfig.hours.replace("Monday to Saturday", "Mon – Sat") },
  ];

  return (
    <footer className="relative overflow-hidden rounded-t-[32px] bg-[#151310] text-[#F4EBDD] md:rounded-t-[56px]">
      {/* soft warm glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(249,130,27,0.22),transparent)]" />

      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        {/* ── Brand + link columns ── */}
        <div className="grid gap-14 pb-14 pt-16 md:grid-cols-12 md:gap-10 md:pb-20 md:pt-24">
          <div className="md:col-span-5">
            <Link href="/" className="group flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-[20deg]">
                <Image src="/images/logo.png" alt="" width={24} height={24} className="h-6 w-auto" />
              </span>
              <span className="font-display text-[34px] leading-none tracking-wide">{siteConfig.name}</span>
            </Link>
            <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-[#F4EBDD]/60">
              A digital product studio building websites, apps, AI and cloud for brands that want to move faster than their market.
            </p>
            <ul className="mt-8 flex gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#F4EBDD]/15 text-[#F4EBDD]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#F9821B] hover:bg-[#F9821B] hover:text-[#151310]"
                  >
                    {s.svg}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F9821B]">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-[15px] text-[#F4EBDD]/75 transition-colors duration-300 hover:text-[#F4EBDD]"
                      >
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contact strip ── */}
        <div className="grid border-y border-[#F4EBDD]/10 sm:grid-cols-2 lg:grid-cols-4">
          {contact.map((c, i) => {
            const inner = (
              <>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F4EBDD]/45">{c.label}</span>
                <span className="mt-2 block text-[15px] leading-snug text-[#F4EBDD] md:text-base">{c.value}</span>
              </>
            );
            // Dividers between cells at every breakpoint; first column stays flush with the content edge.
            const cellBorders = [
              "",
              "border-t sm:border-t-0 sm:border-l sm:pl-8",
              "border-t lg:border-t-0 lg:border-l lg:pl-8",
              "border-t lg:border-t-0 sm:border-l sm:pl-8",
            ];
            const cls = `block border-[#F4EBDD]/10 py-6 pr-6 ${cellBorders[i]}`;
            return c.href ? (
              <a key={c.label} href={c.href} className={`${cls} group transition-colors hover:text-[#F9821B]`}>
                {inner}
              </a>
            ) : (
              <div key={c.label} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>

        {/* ── Wordmark: spans the content column exactly ── */}
        <div className="footer-word pt-12 md:pt-16">
          <svg viewBox={WORD_BOX} className="block h-auto w-full" role="img" aria-label={siteConfig.name}>
            <text x="0" y="0" fontSize="1000" fill="#F9821B" style={{ fontFamily: "var(--font-anton), Impact, sans-serif" }}>
              LIVTECH
            </text>
          </svg>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-10 flex flex-col items-start gap-5 border-t border-[#F4EBDD]/10 py-7 text-[13px] text-[#F4EBDD]/50 md:mt-12 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <ul className="flex gap-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[#F4EBDD]">{l.label}</Link>
              </li>
            ))}
          </ul>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 font-semibold uppercase tracking-[0.15em] text-[#F4EBDD]/80 transition-colors hover:text-[#F4EBDD]"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F9821B] text-[#151310] transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
