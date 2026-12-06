import { Resend } from "resend";

/**
 * Lead delivery. Every form submission (contact, quote, consultation,
 * newsletter) is emailed to the team through Resend.
 *
 * Required in production:
 *   RESEND_API_KEY   – from https://resend.com/api-keys
 *   LEADS_TO_EMAIL   – where leads go (comma-separate several addresses)
 * Optional:
 *   LEADS_FROM_EMAIL – sender on a domain verified in Resend,
 *                      e.g. "Livtech Website <leads@yourdomain.com>"
 */

export class LeadDeliveryError extends Error {}

const FROM_FALLBACK = "Livtech Website <onboarding@resend.dev>";

function config() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.LEADS_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.LEADS_FROM_EMAIL?.trim() || FROM_FALLBACK;
  return { apiKey, to, from, ready: Boolean(apiKey && to.length) };
}

export function leadDeliveryReady() {
  return config().ready;
}

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderHtml(title: string, fields: Record<string, string | undefined>) {
  const rows = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#F4EBDD;font:600 12px/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:#6b6258;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:10px 14px;font:15px/1.55 Arial,sans-serif;color:#151310;white-space:pre-wrap">${esc(String(v))}</td></tr>`
    )
    .join("");
  return `<div style="background:#FFFAF2;padding:24px">
  <h2 style="margin:0 0 16px;font:700 22px Arial,sans-serif;color:#151310">${esc(title)}</h2>
  <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #eadfcd">${rows}</table>
  <p style="margin-top:16px;font:12px Arial,sans-serif;color:#8a8076">Sent from the website form · reply to this email to answer the sender directly.</p>
</div>`;
}

function renderText(title: string, fields: Record<string, string | undefined>) {
  return [
    title,
    "",
    ...Object.entries(fields)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `${k}: ${v}`),
  ].join("\n");
}

export async function deliverLead(opts: {
  subject: string;
  replyTo?: string;
  fields: Record<string, string | undefined>;
}) {
  const { apiKey, to, from, ready } = config();

  if (!ready) {
    if (process.env.NODE_ENV === "production") {
      // Never pretend a lead was received when it can't be delivered.
      console.error("[leads] RESEND_API_KEY / LEADS_TO_EMAIL not set; lead NOT delivered:", opts.subject);
      throw new LeadDeliveryError("Lead delivery is not configured");
    }
    console.info("[leads] (dev, email not configured)", opts.subject, opts.fields);
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: opts.subject,
    replyTo: opts.replyTo,
    html: renderHtml(opts.subject, opts.fields),
    text: renderText(opts.subject, opts.fields),
  });
  if (error) {
    console.error("[leads] Resend error:", error);
    throw new LeadDeliveryError(error.message);
  }
}
