import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deliverLead } from "./leads";
import { clientIp, rateLimit } from "./rate-limit";

/** Hidden field the forms render off-screen; real people leave it empty. */
export const HONEYPOT = "website";

type LeadRouteOptions<S extends z.ZodTypeAny> = {
  name: string;
  schema: S;
  success: string;
  limit?: number;
  toLead: (data: z.infer<S>) => { subject: string; replyTo?: string; fields: Record<string, string | undefined> };
};

export function createLeadRoute<S extends z.ZodTypeAny>(opts: LeadRouteOptions<S>) {
  return async function POST(request: NextRequest) {
    const rl = rateLimit(`${opts.name}:${clientIp(request.headers)}`, opts.limit ?? 5);
    if (!rl.ok) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again in a few minutes." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });
    }

    // Bots fill every field: accept quietly, deliver nothing.
    if (body && typeof body === "object" && (body as Record<string, unknown>)[HONEYPOT]) {
      return NextResponse.json({ success: true, message: opts.success }, { status: 201 });
    }

    const parsed = opts.schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, errors: parsed.error.issues }, { status: 400 });
    }

    try {
      await deliverLead(opts.toLead(parsed.data));
    } catch {
      return NextResponse.json(
        { success: false, message: "We couldn't send your message right now. Please email or call us instead." },
        { status: 503 }
      );
    }

    return NextResponse.json({ success: true, message: opts.success }, { status: 201 });
  };
}

/** Shared field rules with sane length caps. */
export const f = {
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30),
  short: z.string().trim().max(120),
  long: z.string().trim().max(5000),
};
