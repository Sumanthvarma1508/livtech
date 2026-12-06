"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const contactSchema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email address"),
  phone:   z.string().optional(),
  company: z.string().optional(),
  service: z.string().nullish().transform((v) => v ?? undefined), // radio group yields null when nothing is picked
  message: z.string().min(20, "Message must be at least 20 characters"),
  website: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const services = [
  "Website Development", "Mobile App Development", "UI/UX Design",
  "Digital Marketing", "SEO Services", "Cloud Solutions",
  "AI Solutions", "Custom Software", "Cybersecurity", "Other",
];

const inputCls =
  "w-full rounded-2xl border border-[#151310]/10 bg-[#F4EBDD]/60 px-5 py-4 text-[15px] text-[#151310] placeholder:text-[#151310]/40 transition-all duration-300 focus:border-[#F9821B] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F9821B]/15";
const labelCls = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#151310]/60";
const errCls = "mt-1.5 text-[12px] font-medium text-[#C9520A]";

export function ContactFormSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm<z.input<typeof contactSchema>, unknown, ContactFormData>({
    resolver: zodResolver(contactSchema),
  });
  const selected = useWatch({ control, name: "service" });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await response.json().catch(() => null);
      if (!response.ok) throw new Error(json?.message);
      setIsSubmitted(true);
      reset();
      toast.success("Message sent! We'll get back to you within 24 hours.");
    } catch (e) {
      toast.error((e as Error).message || "Failed to send message. Please try again or email us directly.");
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-[32px] border border-[#151310]/10 bg-[#FFFAF2] p-10 text-center shadow-[0_40px_80px_-40px_rgba(60,25,0,0.35)] md:p-14">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-[#F9821B] text-[#151310]">
          <Check className="h-9 w-9" strokeWidth={2.5} />
        </div>
        <h3 className="font-display text-5xl md:text-6xl">Brief received.</h3>
        <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-[#151310]/70">
          Thank you for reaching out. Our team will review your project and get back to you within 24 hours.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="mt-8 rounded-full border-[1.5px] border-[#151310] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-[#151310] hover:text-[#F4EBDD]"
        >
          Send another brief
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative rounded-[32px] border border-[#151310]/10 bg-[#FFFAF2] p-6 shadow-[0_40px_80px_-40px_rgba(60,25,0,0.35)] sm:p-8 md:p-12"
    >
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" {...register("website")} />
      <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-5xl md:text-6xl">Project brief</h2>
        <span className="text-[13px] text-[#151310]/55">Takes about 2 minutes</span>
      </div>

      {/* Service chips */}
      <fieldset>
        <legend className={labelCls}>What do you need?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {services.map((s) => {
            const on = selected === s;
            return (
              <label
                key={s}
                className={cn(
                  "cursor-pointer select-none rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-300",
                  on
                    ? "border-[#151310] bg-[#151310] text-[#F4EBDD]"
                    : "border-[#151310]/15 bg-white/60 text-[#151310]/75 hover:border-[#151310]/40 hover:text-[#151310]"
                )}
              >
                <input type="radio" value={s} {...register("service")} className="sr-only" />
                {on && <Check className="-ml-0.5 mr-1.5 inline h-3.5 w-3.5 text-[#F9821B]" strokeWidth={3} />}
                {s}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Full name *</label>
          <input id="cf-name" {...register("name")} type="text" placeholder="John Doe" autoComplete="name" className={inputCls} />
          {errors.name && <p className={errCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>Email address *</label>
          <input id="cf-email" {...register("email")} type="email" placeholder="john@company.com" autoComplete="email" className={inputCls} />
          {errors.email && <p className={errCls}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelCls}>Phone</label>
          <input id="cf-phone" {...register("phone")} type="tel" placeholder="+91 9XXXXXXXXX" autoComplete="tel" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelCls}>Company</label>
          <input id="cf-company" {...register("company")} type="text" placeholder="Your company" autoComplete="organization" className={inputCls} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className={labelCls}>Tell us about the project *</label>
        <textarea
          id="cf-message"
          {...register("message")}
          rows={6}
          placeholder="Goals, timeline, budget, links to anything that inspires you…"
          className={cn(inputCls, "resize-none")}
        />
        {errors.message && <p className={errCls}>{errors.message.message}</p>}
      </div>

      <div className="mt-8 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
        <p className="max-w-xs text-[12px] leading-relaxed text-[#151310]/55">
          By submitting, you agree to our{" "}
          <a href="/privacy-policy" className="underline decoration-[#F9821B] decoration-2 underline-offset-2 hover:text-[#151310]">
            Privacy Policy
          </a>
          . No spam, ever.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex w-full items-center justify-between gap-4 rounded-full bg-[#151310] py-3 pl-7 pr-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#F4EBDD] transition-transform duration-300 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send project brief"}
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F9821B] text-[#151310] transition-transform duration-500 group-hover:rotate-45">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
          </span>
        </button>
      </div>
    </form>
  );
}
