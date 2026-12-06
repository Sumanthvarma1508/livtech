"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";

const inputCls =
  "w-full rounded-xl border border-[#151310]/12 bg-white/70 py-3 pl-10 pr-4 text-sm text-[#151310] placeholder:text-[#151310]/35 transition-all focus:border-[#F9821B] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F9821B]/15";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await signIn("credentials", { email, password, redirect: false });
      if (!res || res.error) {
        setError("Incorrect email or password.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Sign-in is unavailable right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4EBDD] px-4 text-[#151310]">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(60,25,0,0.35)]">
            <Image src="/images/logo.png" alt="" width={26} height={26} />
          </span>
          <div>
            <p className="font-display text-2xl leading-none">LIVTECH</p>
            <p className="text-xs text-[#151310]/55">Admin dashboard</p>
          </div>
        </div>

        <div className="rounded-3xl border border-[#151310]/10 bg-[#FFFAF2] p-7 shadow-[0_40px_80px_-40px_rgba(60,25,0,0.35)]">
          <h1 className="font-display text-4xl">Welcome back</h1>
          <p className="mb-6 mt-1 text-sm text-[#151310]/60">Sign in to your admin account</p>

          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#151310]/60">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#151310]/40" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#151310]/60">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#151310]/40" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#151310]/45 transition-colors hover:text-[#151310]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-[#F9821B]/12 px-3.5 py-2.5 text-[13px] font-medium text-[#C9520A]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !email || !password}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#151310] px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#F4EBDD] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign in
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[#151310]/45">© {new Date().getFullYear()} Livtech. All rights reserved.</p>
      </div>
    </div>
  );
}
