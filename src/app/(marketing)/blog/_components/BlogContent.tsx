"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

import type { BlogListItem as Post } from "@/lib/content/blog";

const CAT: Record<string, { bg: string; fg: string }> = {
  "Web Development":   { bg: "#DBEAFE", fg: "#1D4ED8" },
  "Mobile Dev":        { bg: "#CFFAFE", fg: "#0E7490" },
  "AI Solutions":      { bg: "#EDE9FE", fg: "#7C3AED" },
  "Cloud":             { bg: "#FED7AA", fg: "#C2410C" },
  "SEO":               { bg: "#DCFCE7", fg: "#15803D" },
  "Cybersecurity":     { bg: "#FFE4E6", fg: "#BE185D" },
  "UI/UX Design":      { bg: "#FEF9C3", fg: "#92400E" },
  "Digital Marketing": { bg: "#ECFDF5", fg: "#065F46" },
  "Backend":           { bg: "#F3F4F6", fg: "#374151" },
  "Branding":          { bg: "#FDF2F8", fg: "#9D174D" },
  "Custom Software":   { bg: "#F0F9FF", fg: "#0C4A6E" },
};

function catColor(category: string) {
  return CAT[category] ?? { bg: "#F3F4F6", fg: "#374151" };
}

/* ── Particle positions (fixed to avoid hydration mismatch) ── */
const PARTICLES = [
  { left: "10%", top: "12%", delay: 0.0, dur: 4.5 },
  { left: "26%", top: "7%",  delay: 0.5, dur: 5.2 },
  { left: "52%", top: "10%", delay: 1.1, dur: 3.9 },
  { left: "71%", top: "16%", delay: 0.3, dur: 4.8 },
  { left: "86%", top: "8%",  delay: 0.8, dur: 5.4 },
  { left: "6%",  top: "52%", delay: 1.4, dur: 4.2 },
  { left: "83%", top: "58%", delay: 0.4, dur: 3.7 },
  { left: "18%", top: "73%", delay: 1.7, dur: 5.0 },
  { left: "63%", top: "68%", delay: 0.6, dur: 4.6 },
  { left: "43%", top: "83%", delay: 2.0, dur: 3.8 },
];

/* ── Ring background ── */
function HeroBackground() {
  const rings = [
    { r: 200, dur: 30, dir:  1, stroke: "rgba(61,90,46,0.12)", dash: "12 8" },
    { r: 320, dur: 45, dir: -1, stroke: "rgba(61,90,46,0.07)", dash: "6 14" },
    { r: 450, dur: 60, dir:  1, stroke: "rgba(61,90,46,0.04)", dash: "4 10" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="bl-dot" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(61,90,46,0.28)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bl-dot)" />
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(134,163,114,0.10) 0%, transparent 70%)" }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {rings.map((rg, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ width: rg.r * 2, height: rg.r * 2, left: -rg.r, top: -rg.r }}
            animate={{ rotate: rg.dir > 0 ? 360 : -360 }}
            transition={{ duration: rg.dur, repeat: Infinity, ease: "linear" }}
          >
            <svg width="100%" height="100%" viewBox={`0 0 ${rg.r * 2} ${rg.r * 2}`} fill="none">
              <circle cx={rg.r} cy={rg.r} r={rg.r - 1} stroke={rg.stroke} strokeWidth="1.2" strokeDasharray={rg.dash} />
              <circle cx={rg.r} cy="3" r="3.5" fill="rgba(61,90,46,0.45)" />
            </svg>
          </motion.div>
        ))}
      </div>
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#3d5a2e]/30"
          style={{ left: p.left, top: p.top }}
          animate={{ y: [0, -18, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ── Large horizontal featured card (first post) ── */
function FeaturedHeroCard({ post }: { post: Post }) {
  const { bg, fg } = catColor(post.category);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(0,0,0,0.10)" }}
      transition={{ duration: 0.25 }}
      className="group rounded-2xl bg-white border border-black/[0.07] overflow-hidden"
    >
      <Link href={`/blog/${post.slug}`} className="grid md:grid-cols-2 gap-0">
        {/* Image */}
        <div className="relative h-60 md:h-80 overflow-hidden">
          <Image
            src={post.thumbnail} alt={post.title} fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
          {/* Accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: fg }} />
        </div>
        {/* Content */}
        <div className="p-7 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
              style={{ background: bg, color: fg }}
            >
              {post.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#3d5a2e]/10 text-[10px] font-semibold text-[#3d5a2e] uppercase tracking-wider">
              Featured
            </span>
          </div>
          <h2 className="text-[18px] sm:text-[22px] font-bold text-[#0a0a08] leading-tight mb-3 tracking-tight group-hover:text-[#3d5a2e] transition-colors duration-300">
            {post.title}
          </h2>
          <p className="text-[13px] text-black/55 leading-relaxed mb-5 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-[11px] text-black/42">
              <span className="flex items-center gap-1">
                <Clock size={11} strokeWidth={2} /> {post.readTime} min read
              </span>
              <span>{post.publishedAt}</span>
            </div>
            <div
              className="flex items-center gap-1 text-[12px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: fg }}
            >
              Read <ArrowRight size={13} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Secondary featured card (posts 2 & 3) ── */
function FeaturedCard({ post }: { post: Post }) {
  const { fg } = catColor(post.category);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 20px 48px rgba(0,0,0,0.09)" }}
      transition={{ duration: 0.25 }}
      className="group rounded-2xl bg-white border border-black/[0.07] overflow-hidden flex flex-col"
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <div className="relative h-44 overflow-hidden flex-shrink-0">
          <Image
            src={post.thumbnail} alt={post.title} fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: fg }} />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[9.5px] font-semibold text-white/90">
              {post.category}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#3d5a2e]/80 backdrop-blur-sm text-[9.5px] font-semibold text-white">
              Featured
            </span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-[14px] font-bold text-[#0a0a08] leading-snug mb-2 group-hover:text-[#3d5a2e] transition-colors duration-300 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-[12px] text-black/52 leading-relaxed line-clamp-2 flex-1">{post.excerpt}</p>
          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-black/[0.06]">
            <span className="flex items-center gap-1 text-[11px] text-black/42">
              <Clock size={10} strokeWidth={2} /> {post.readTime} min
            </span>
            <span className="text-[11px] text-black/40">{post.publishedAt}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Regular article card (filterable grid) ── */
function ArticleCard({ post }: { post: Post }) {
  const { bg, fg } = catColor(post.category);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.22 }}
      className="group rounded-2xl bg-white border border-black/[0.07] overflow-hidden flex flex-col"
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <div className="relative h-40 overflow-hidden flex-shrink-0">
          <Image
            src={post.thumbnail} alt={post.title} fill
            className="object-cover transition-transform duration-600 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-300 group-hover:h-1" style={{ background: fg }} />
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className="px-2 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wide"
              style={{ background: bg, color: fg }}
            >
              {post.category}
            </span>
            <span className="text-[10.5px] text-black/38">{post.publishedAt}</span>
          </div>
          <h3 className="text-[13px] font-bold text-[#0a0a08] leading-snug mb-2 line-clamp-2 group-hover:text-[#3d5a2e] transition-colors duration-250">
            {post.title}
          </h3>
          <p className="text-[11.5px] text-black/50 leading-relaxed line-clamp-2 flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-black/[0.06]">
            <span className="flex items-center gap-1 text-[10.5px] text-black/40">
              <Clock size={10} strokeWidth={2} /> {post.readTime} min read
            </span>
            <span
              className="flex items-center gap-0.5 text-[10.5px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: fg }}
            >
              Read <ArrowRight size={10} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Motion variants ── */
const fade = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const vp = { once: true, margin: "-80px" as const };

/* ════════ Main export ════════ */
export function BlogContent({ posts: POSTS }: { posts: Post[] }) {
  const featured = POSTS.filter((p) => p.featured);
  const rest     = POSTS.filter((p) => !p.featured);

  const allCategories = ["All", ...Array.from(new Set(rest.map((p) => p.category))).sort()];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? rest : rest.filter((p) => p.category === activeCategory);

  const featRef  = useRef<HTMLDivElement>(null);
  const listRef  = useRef<HTMLDivElement>(null);
  const featIn   = useInView(featRef,  vp);
  const listIn   = useInView(listRef,  vp);

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative pt-28 pb-16 overflow-hidden" style={{ background: "#f5f5f7" }}>
        <HeroBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-sm mb-6 text-[11px] font-semibold text-black/52 uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3d5a2e]" />
            Blog &amp; Insights
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.10, duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-[#0a0a08] leading-[1.06] tracking-[-0.03em] mb-5"
          >
            Technology Insights &amp;
            <br />
            <span className="text-[#3d5a2e]">Industry Trends</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="text-[15px] text-black/55 max-w-[500px] mx-auto leading-relaxed mb-10"
          >
            Expert perspectives on web development, mobile apps, cloud, AI, cybersecurity,
            and digital transformation from the Livetech team.
          </motion.p>

          {/* Stats chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            {[
              { val: String(POSTS.length), lbl: POSTS.length === 1 ? "Article" : "Articles" },
              { val: String(new Set(POSTS.map((p) => p.category)).size), lbl: "Categories" },
              { val: `${POSTS.reduce((n, p) => n + p.readTime, 0)} min`, lbl: "Total Reading" },
              { val: "Weekly",    lbl: "New Posts" },
            ].map(({ val, lbl }) => (
              <div key={lbl} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.07] shadow-sm">
                <span className="text-[13px] font-bold text-[#0a0a08]">{val}</span>
                <span className="text-[11px] text-black/45">{lbl}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Featured Articles ─── */}
      <section className="py-12" ref={featRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            variants={fade} initial="hidden" animate={featIn ? "show" : "hidden"}
            className="text-[11px] font-semibold text-black/40 uppercase tracking-widest mb-5"
          >
            Featured Articles
          </motion.p>
          <motion.div
            variants={stagger} initial="hidden" animate={featIn ? "show" : "hidden"}
            className="space-y-4"
          >
            {/* First featured — large horizontal */}
            <motion.div variants={fade}>
              <FeaturedHeroCard post={featured[0]} />
            </motion.div>
            {/* Featured 2 & 3 — side by side */}
            <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-4">
              {featured.slice(1).map((post) => (
                <motion.div key={post.slug} variants={fade}>
                  <FeaturedCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── All Articles with category filter ─── */}
      {rest.length > 0 && (
      <section className="pb-20" ref={listRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter pills */}
          <motion.div
            variants={fade} initial="hidden" animate={listIn ? "show" : "hidden"}
            className="mb-8"
          >
            <p className="text-[11px] font-semibold text-black/40 uppercase tracking-widest mb-4">
              All Articles
            </p>
            <div className="flex gap-2 flex-wrap overflow-x-auto pb-1">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="relative px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors duration-200 whitespace-nowrap"
                  style={{
                    color: activeCategory === cat ? "#fff" : "rgba(0,0,0,0.55)",
                    zIndex: 0,
                  }}
                >
                  {activeCategory === cat && (
                    <motion.span
                      layoutId="blog-active-cat"
                      className="absolute inset-0 rounded-full bg-[#3d5a2e]"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-black/35 mt-3">
              Showing {filtered.length} article{filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            </p>
          </motion.div>

          {/* Animated articles grid */}
          <AnimatePresence mode="popLayout">
            <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((post) => (
                <motion.div
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                >
                  <ArticleCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-black/40 text-[14px]">
              No articles in this category yet. Check back soon.
            </div>
          )}
        </div>
      </section>
      )}
    </>
  );
}
