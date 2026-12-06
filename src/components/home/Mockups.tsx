/**
 * Product "screens" built in HTML/CSS and used as image compositions.
 * Every size inside is in container-query units (cqw = 1% of the mock's own
 * width), so each mock stays crisp and perfectly proportioned at any size.
 * Swap any of them for real screenshots (next/image) whenever you like.
 */
import {
  ArrowDownLeft, ArrowUpRight, BarChart3, Check, Home, Lock, Mic, Paperclip, Plus,
  Search, Send, ShoppingBag, Sparkles, User, Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

/* ───────────────────────── Web platform: online store ───────────────────────── */

export function BrowserMock({ className, tone = "cream" }: { className?: string; tone?: "cream" | "ink" }) {
  const ink = tone === "ink";
  const fg = ink ? "text-[#F4EBDD]" : "text-[#151310]";
  const muted = ink ? "text-[#F4EBDD]/55" : "text-[#151310]/55";
  const products = [
    { n: "Aero Lamp", p: "₹2,499", bg: "from-[#F9821B] to-[#C9520A]", dot: "from-[#FFD7AE] to-[#F9821B]" },
    { n: "Cloud Chair", p: "₹8,999", bg: "from-[#F1D6A3] to-[#D9C8AE]", dot: "from-white to-[#E9DAC1]" },
    { n: "Orbit Speaker", p: "₹4,299", bg: "from-[#3a332c] to-[#151310]", dot: "from-[#5A5249] to-[#151310]" },
  ];
  return (
    <div className={cn("@container", className)}>
    <div
      className={cn(
        "overflow-hidden rounded-[2.6cqw] shadow-[0_40px_80px_-30px_rgba(60,25,0,0.45)]",
        ink ? "bg-[#1f1b17]" : "bg-[#FFFAF2]"
      )}
    >
      {/* window chrome */}
      <div className={cn("flex items-center gap-[1.2cqw] px-[3cqw] py-[1.8cqw]", ink ? "bg-[#2a2520]" : "bg-[#EFE2CD]")}>
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#F9821B]" />
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#F1D6A3]" />
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#151310]/25" />
        <span
          className={cn(
            "ml-[2cqw] flex flex-1 items-center gap-[1cqw] rounded-full px-[2cqw] py-[0.8cqw] text-[1.8cqw]",
            ink ? "bg-white/5 text-[#F4EBDD]/60" : "bg-white/70 text-[#151310]/60"
          )}
        >
          <Lock className="h-[1.8cqw] w-[1.8cqw]" /> nova.store
        </span>
      </div>

      <div className="px-[4cqw] pb-[4cqw] pt-[2.6cqw]">
        {/* site nav */}
        <div className="flex items-center justify-between">
          <span className={cn("font-display text-[3.4cqw] leading-none", fg)}>NOVA</span>
          <span className={cn("flex gap-[3cqw] text-[1.8cqw] font-medium", muted)}>
            <span className={fg}>Shop</span>
            <span>Collections</span>
            <span>Journal</span>
          </span>
          <span className="flex items-center gap-[1.6cqw]">
            <Search className={cn("h-[2.4cqw] w-[2.4cqw]", muted)} />
            <span className="flex items-center gap-[0.8cqw] rounded-full bg-[#F9821B] px-[1.8cqw] py-[0.8cqw] text-[1.7cqw] font-semibold text-[#151310]">
              <ShoppingBag className="h-[1.9cqw] w-[1.9cqw]" /> 2
            </span>
          </span>
        </div>

        {/* hero */}
        <div className="mt-[3.4cqw] grid grid-cols-[1.15fr_1fr] gap-[3cqw]">
          <div className="flex flex-col justify-center">
            <span className="text-[1.6cqw] font-semibold uppercase tracking-[0.2em] text-[#F9821B]">New season · 2026</span>
            <span className={cn("font-display mt-[1.2cqw] text-[6.4cqw] leading-[0.9]", fg)}>
              Designed to
              <br />
              stand out.
            </span>
            <span className={cn("mt-[1.6cqw] text-[1.8cqw] leading-snug", muted)}>
              Objects for modern homes. Free delivery across India.
            </span>
            <span className="mt-[2.4cqw] flex gap-[1.4cqw]">
              <span className={cn("rounded-full px-[2.6cqw] py-[1.2cqw] text-[1.7cqw] font-semibold", ink ? "bg-[#F4EBDD] text-[#151310]" : "bg-[#151310] text-[#F4EBDD]")}>
                Shop now
              </span>
              <span className={cn("rounded-full border px-[2.6cqw] py-[1.2cqw] text-[1.7cqw] font-semibold", ink ? "border-white/25 text-[#F4EBDD]" : "border-[#151310]/25 text-[#151310]")}>
                Explore
              </span>
            </span>
          </div>
          <div className="relative grid aspect-[1/0.95] place-items-center overflow-hidden rounded-[2cqw] bg-gradient-to-br from-[#F9821B] to-[#C9520A]">
            <div className="absolute bottom-[14%] h-[10%] w-[56%] rounded-[50%] bg-[#7A2E04]/40" />
            <div className="relative h-[54%] w-[54%] -translate-y-[6%] rounded-full bg-gradient-to-br from-[#FFE2C4] via-[#F9A65A] to-[#C9520A] shadow-[inset_-1.6cqw_-2cqw_3cqw_rgba(120,40,0,0.45)]" />
            <span className="absolute left-[7%] top-[7%] rounded-full bg-[#151310] px-[1.4cqw] py-[0.6cqw] text-[1.5cqw] font-semibold text-[#F4EBDD]">−30%</span>
            <span className="absolute bottom-[7%] right-[7%] rounded-[1.2cqw] bg-white/90 px-[1.6cqw] py-[0.8cqw] text-[1.6cqw] font-semibold text-[#151310]">
              Aero Lamp · ₹2,499
            </span>
          </div>
        </div>

        {/* product row */}
        <div className="mt-[3cqw] grid grid-cols-3 gap-[2cqw]">
          {products.map((p) => (
            <div key={p.n} className={cn("rounded-[1.6cqw] p-[1.2cqw]", ink ? "bg-white/5" : "bg-[#151310]/[0.04]")}>
              <div className={cn("grid aspect-[4/3] place-items-center rounded-[1.2cqw] bg-gradient-to-br", p.bg)}>
                <div className={cn("h-[40%] w-[30%] rounded-full bg-gradient-to-br shadow-[inset_-0.6cqw_-0.8cqw_1.2cqw_rgba(0,0,0,0.25)]", p.dot)} />
              </div>
              <div className="mt-[1cqw] flex items-center justify-between px-[0.4cqw] text-[1.6cqw]">
                <span className={cn("font-medium", fg)}>{p.n}</span>
                <span className="font-semibold text-[#F9821B]">{p.p}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

/* ───────────────────────── Mobile app: finance ───────────────────────── */

export function PhoneMock({ className }: { className?: string }) {
  const tx = [
    { n: "Swiggy", c: "Food · Today", a: "−₹420", out: true, tone: "bg-[#F9821B]" },
    { n: "Salary", c: "Income · Mon", a: "+₹85,000", out: false, tone: "bg-[#151310]" },
    { n: "Uber", c: "Travel · Sun", a: "−₹260", out: true, tone: "bg-[#F1D6A3]" },
  ];
  return (
    <div className={cn("@container", className)}>
    <div className="h-full rounded-[13cqw] bg-[#151310] p-[3.2cqw] shadow-[0_40px_70px_-25px_rgba(40,15,0,0.55)]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[10.5cqw] bg-[#F4EBDD] px-[6cqw]">
        {/* status bar + notch */}
        <div className="flex items-center justify-between pt-[4cqw] text-[4cqw] font-semibold text-[#151310]">
          <span>9:41</span>
          <span className="absolute left-1/2 top-[2.6cqw] h-[6.5cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-[#151310]" />
          <span className="flex items-end gap-[0.8cqw]">
            {[1.6, 2.4, 3.2].map((h) => (
              <span key={h} className="w-[1cqw] rounded-sm bg-[#151310]" style={{ height: `${h}cqw` }} />
            ))}
            <span className="ml-[1cqw] h-[3.2cqw] w-[6cqw] rounded-[1cqw] border-[0.5cqw] border-[#151310] p-[0.4cqw]">
              <span className="block h-full w-3/4 rounded-[0.4cqw] bg-[#151310]" />
            </span>
          </span>
        </div>

        {/* greeting */}
        <div className="mt-[6cqw] flex items-center justify-between">
          <div>
            <div className="text-[4cqw] text-[#151310]/55">Good morning,</div>
            <div className="font-display text-[9.5cqw] leading-none text-[#151310]">RIYA</div>
          </div>
          <div className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-[#F1D6A3] text-[4.6cqw] font-bold text-[#151310]">R</div>
        </div>

        {/* balance card */}
        <div className="mt-[4.5cqw] rounded-[6cqw] bg-[#F9821B] p-[5cqw] text-[#151310]">
          <div className="flex items-center justify-between text-[3.6cqw] font-medium">
            <span>Total balance</span>
            <span className="rounded-full bg-[#151310] px-[2.4cqw] py-[0.8cqw] text-[3.2cqw] font-semibold text-[#F4EBDD]">+12.4%</span>
          </div>
          <div className="font-display mt-[1.5cqw] text-[12cqw] leading-none">₹48,210</div>
          <div className="mt-[3.4cqw] flex h-[10cqw] items-end gap-[1.6cqw]">
            {[38, 62, 30, 78, 52, 92, 70].map((h, i) => (
              <span key={i} className={cn("flex-1 rounded-[1cqw]", i === 5 ? "bg-[#151310]" : "bg-[#151310]/35")} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* quick actions */}
        <div className="mt-[4.5cqw] grid grid-cols-4 gap-[2cqw] text-center">
          {[
            { I: Send, l: "Send" },
            { I: Wallet, l: "Pay" },
            { I: Plus, l: "Top up" },
            { I: BarChart3, l: "Stats" },
          ].map(({ I, l }) => (
            <div key={l} className="flex flex-col items-center gap-[1.2cqw]">
              <span className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-white shadow-[0_1cqw_2cqw_rgba(60,25,0,0.08)]">
                <I className="h-[4.6cqw] w-[4.6cqw] text-[#151310]" />
              </span>
              <span className="text-[3.2cqw] font-medium text-[#151310]/70">{l}</span>
            </div>
          ))}
        </div>

        {/* transactions */}
        <div className="mt-[5cqw] flex items-center justify-between text-[3.8cqw]">
          <span className="font-semibold text-[#151310]">Recent</span>
          <span className="text-[#F9821B]">See all</span>
        </div>
        <div className="mt-[2cqw] space-y-[2cqw]">
          {tx.map((t) => (
            <div key={t.n} className="flex items-center gap-[3cqw] rounded-[4cqw] bg-white/80 p-[2.6cqw]">
              <span className={cn("grid h-[9cqw] w-[9cqw] place-items-center rounded-[3cqw]", t.tone)}>
                {t.out ? (
                  <ArrowUpRight className={cn("h-[4.2cqw] w-[4.2cqw]", t.tone === "bg-[#151310]" ? "text-[#F4EBDD]" : "text-[#151310]")} />
                ) : (
                  <ArrowDownLeft className="h-[4.2cqw] w-[4.2cqw] text-[#F9821B]" />
                )}
              </span>
              <span className="flex-1 leading-tight">
                <span className="block text-[3.8cqw] font-semibold text-[#151310]">{t.n}</span>
                <span className="block text-[3cqw] text-[#151310]/50">{t.c}</span>
              </span>
              <span className={cn("text-[3.8cqw] font-semibold", t.out ? "text-[#151310]" : "text-[#C9520A]")}>{t.a}</span>
            </div>
          ))}
        </div>

        {/* tab bar */}
        <div className="absolute inset-x-[5cqw] bottom-[4cqw] flex items-center justify-around rounded-full bg-[#151310] py-[3cqw]">
          {[Home, BarChart3, Wallet, User].map((I, i) => (
            <I key={i} className={cn("h-[5cqw] w-[5cqw]", i === 0 ? "text-[#F9821B]" : "text-[#F4EBDD]/50")} />
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

/* ───────────────────────── Cloud & data: analytics ───────────────────────── */

export function DashboardMock({ className }: { className?: string }) {
  const kpis = [
    { l: "Revenue", v: "₹12.4L", d: "+18%" },
    { l: "Active users", v: "48.2K", d: "+9%" },
    { l: "Uptime", v: "99.99%", d: "30d" },
  ];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const servers = [
    { n: "api-prod", r: "ap-south-1", load: 62 },
    { n: "db-primary", r: "ap-south-1", load: 74 },
  ];
  return (
    <div className={cn("@container", className)}>
    <div className="rounded-[3.4cqw] bg-[#FFFAF2] p-[4.4cqw] shadow-[0_40px_80px_-30px_rgba(60,25,0,0.5)]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[2.8cqw] font-medium text-[#151310]/50">Workspace · Nova</div>
          <div className="font-display text-[6.4cqw] leading-none text-[#151310]">ANALYTICS</div>
        </div>
        <span className="rounded-full border border-[#151310]/15 px-[2.6cqw] py-[1.2cqw] text-[2.6cqw] font-medium text-[#151310]/70">Last 30 days</span>
      </div>

      <div className="mt-[3.4cqw] grid grid-cols-3 gap-[2.2cqw]">
        {kpis.map((k) => (
          <div key={k.l} className="rounded-[2.4cqw] bg-[#151310]/[0.05] p-[2.4cqw]">
            <div className="text-[2.5cqw] font-medium text-[#151310]/55">{k.l}</div>
            <div className="font-display mt-[0.8cqw] text-[5.4cqw] leading-none text-[#151310]">{k.v}</div>
            <div className="mt-[1cqw] inline-block rounded-full bg-[#F9821B]/15 px-[1.4cqw] py-[0.4cqw] text-[2.3cqw] font-semibold text-[#C9520A]">{k.d}</div>
          </div>
        ))}
      </div>

      <div className="mt-[3cqw] grid grid-cols-[1.7fr_1fr] gap-[2.4cqw]">
        {/* line chart */}
        <div className="rounded-[2.4cqw] bg-white p-[2.6cqw]">
          <div className="flex items-center justify-between text-[2.5cqw]">
            <span className="font-semibold text-[#151310]">Traffic</span>
            <span className="flex items-center gap-[1.8cqw] text-[#151310]/55">
              <span className="flex items-center gap-[0.6cqw]"><i className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#F9821B]" />2026</span>
              <span className="flex items-center gap-[0.6cqw]"><i className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#151310]/30" />2025</span>
            </span>
          </div>
          <svg viewBox="0 0 300 120" className="mt-[1.6cqw] h-auto w-full">
            <defs>
              <linearGradient id="dash-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F9821B" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F9821B" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 50, 80].map((y) => (
              <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#151310" strokeOpacity="0.07" strokeWidth="1.5" />
            ))}
            <path d="M0 96 C30 90 50 66 80 70 S130 44 160 48 210 22 240 26 280 12 300 8 V110 H0Z" fill="url(#dash-fill)" />
            <path d="M0 96 C30 90 50 66 80 70 S130 44 160 48 210 22 240 26 280 12 300 8" fill="none" stroke="#F9821B" strokeWidth="4" strokeLinecap="round" />
            <path d="M0 104 C40 100 70 90 110 92 S190 76 230 72 280 66 300 62" fill="none" stroke="#151310" strokeOpacity="0.3" strokeWidth="2.5" strokeDasharray="6 6" />
            <circle cx="240" cy="26" r="6" fill="#151310" stroke="#FFFAF2" strokeWidth="3" />
          </svg>
          <div className="mt-[0.6cqw] flex justify-between text-[2.2cqw] text-[#151310]/45">
            {months.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>

        {/* donut */}
        <div className="flex flex-col rounded-[2.4cqw] bg-[#151310] p-[2.6cqw] text-[#F4EBDD]">
          <span className="text-[2.5cqw] font-semibold">Sources</span>
          <div className="relative mx-auto my-[2cqw] aspect-square w-[70%] rounded-full" style={{ background: "conic-gradient(#F9821B 0 48%, #F1D6A3 48% 76%, #F4EBDD55 76% 100%)" }}>
            <div className="absolute inset-[22%] grid place-items-center rounded-full bg-[#151310] text-center">
              <span className="font-display text-[4.4cqw] leading-none">48%</span>
            </div>
          </div>
          <div className="space-y-[0.8cqw] text-[2.2cqw]">
            {[["Organic", "bg-[#F9821B]"], ["Social", "bg-[#F1D6A3]"], ["Direct", "bg-[#F4EBDD]/40"]].map(([l, c]) => (
              <div key={l} className="flex items-center gap-[1cqw]"><i className={cn("h-[1.4cqw] w-[1.4cqw] rounded-full", c)} />{l}</div>
            ))}
          </div>
        </div>
      </div>

      {/* servers */}
      <div className="mt-[2.4cqw] space-y-[1.4cqw]">
        {servers.map((s) => (
          <div key={s.n} className="flex items-center gap-[2cqw] rounded-[2cqw] bg-[#151310]/[0.04] px-[2.4cqw] py-[1.6cqw] text-[2.5cqw]">
            <span className="grid h-[3.4cqw] w-[3.4cqw] place-items-center rounded-full bg-[#F9821B]">
              <Check className="h-[2.2cqw] w-[2.2cqw] text-[#151310]" strokeWidth={3} />
            </span>
            <span className="w-[24%] font-semibold text-[#151310]">{s.n}</span>
            <span className="w-[20%] text-[#151310]/50">{s.r}</span>
            <span className="h-[1.4cqw] flex-1 overflow-hidden rounded-full bg-[#151310]/10">
              <span className="block h-full rounded-full bg-[#151310]" style={{ width: `${s.load}%` }} />
            </span>
            <span className="w-[8%] text-right font-medium text-[#151310]/70">{s.load}%</span>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

/* ───────────────────────── AI solution: assistant ───────────────────────── */

export function ChatMock({ className }: { className?: string }) {
  return (
    <div className={cn("@container", className)}>
    <div className="overflow-hidden rounded-[3.6cqw] bg-[#1f1b17] text-[#F4EBDD] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
      {/* header */}
      <div className="flex items-center gap-[2.4cqw] border-b border-white/10 px-[4cqw] py-[3cqw]">
        <span className="grid h-[7cqw] w-[7cqw] place-items-center rounded-full bg-[#F9821B]">
          <Sparkles className="h-[3.6cqw] w-[3.6cqw] text-[#151310]" />
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-[3cqw] font-semibold">Nova Assistant</span>
          <span className="flex items-center gap-[1cqw] text-[2.4cqw] text-[#F4EBDD]/55">
            <i className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#F9821B]" /> Connected to Helpdesk &amp; Jira
          </span>
        </span>
        <span className="rounded-full bg-white/10 px-[2cqw] py-[0.8cqw] text-[2.3cqw] text-[#F4EBDD]/70">GPT · RAG</span>
      </div>

      <div className="space-y-[3cqw] px-[4cqw] py-[4cqw]">
        {/* user */}
        <div className="ml-auto w-fit max-w-[78%] rounded-[3cqw] rounded-br-[0.8cqw] bg-[#F9821B] px-[3.2cqw] py-[2.2cqw] text-[2.9cqw] font-medium leading-snug text-[#151310]">
          Summarise this week&apos;s support tickets and flag anything urgent.
        </div>

        {/* assistant */}
        <div className="flex gap-[2cqw]">
          <span className="mt-[0.6cqw] grid h-[5.4cqw] w-[5.4cqw] shrink-0 place-items-center rounded-full bg-[#F9821B]/20">
            <Sparkles className="h-[2.8cqw] w-[2.8cqw] text-[#F9821B]" />
          </span>
          <div className="max-w-[88%] rounded-[3cqw] rounded-tl-[0.8cqw] bg-white/[0.07] px-[3.2cqw] py-[2.6cqw] text-[2.8cqw] leading-snug">
            <p>Here&apos;s your weekly summary:</p>
            <ul className="mt-[1.6cqw] space-y-[1.2cqw]">
              <li className="flex gap-[1.6cqw]"><span className="font-semibold text-[#F9821B]">142</span> tickets resolved, replies 38% faster</li>
              <li className="flex gap-[1.6cqw]"><span className="font-semibold text-[#F9821B]">1</span> urgent: OTP login delays on Android</li>
              <li className="flex gap-[1.6cqw]"><span className="font-semibold text-[#F9821B]">3</span> fixes drafted and ready for review</li>
            </ul>
            <div className="mt-[2.4cqw] flex flex-wrap gap-[1.4cqw]">
              <span className="rounded-full bg-[#F4EBDD] px-[2.2cqw] py-[1cqw] text-[2.4cqw] font-semibold text-[#151310]">Create Jira tasks</span>
              <span className="rounded-full border border-white/20 px-[2.2cqw] py-[1cqw] text-[2.4cqw]">View report</span>
            </div>
          </div>
        </div>

        {/* typing */}
        <div className="flex items-center gap-[1cqw] pl-[7.4cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[1.6cqw] w-[1.6cqw] animate-pulse rounded-full bg-[#F4EBDD]/50" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>

      {/* composer */}
      <div className="mx-[4cqw] mb-[4cqw] flex items-center gap-[2cqw] rounded-full bg-white/[0.07] py-[1.6cqw] pl-[3cqw] pr-[1.6cqw]">
        <Paperclip className="h-[3.2cqw] w-[3.2cqw] text-[#F4EBDD]/50" />
        <span className="flex-1 text-[2.8cqw] text-[#F4EBDD]/45">Ask anything…</span>
        <Mic className="h-[3.2cqw] w-[3.2cqw] text-[#F4EBDD]/50" />
        <span className="grid h-[6.4cqw] w-[6.4cqw] place-items-center rounded-full bg-[#F9821B]">
          <Send className="h-[3cqw] w-[3cqw] text-[#151310]" />
        </span>
      </div>
    </div>
    </div>
  );
}
