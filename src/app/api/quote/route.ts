import { z } from "zod";
import { createLeadRoute, f } from "@/lib/server/lead-route";

export const POST = createLeadRoute({
  name: "quote",
  success: "Quote request received. We'll send you a proposal within 24 hours.",
  schema: z.object({
    name: f.name,
    email: f.email,
    phone: f.phone.min(10),
    company: f.short.optional(),
    projectType: f.short.min(1),
    budget: f.short.min(1),
    timeline: f.short.min(1),
    description: f.long.min(50),
  }),
  toLead: (d) => ({
    subject: `Quote request: ${d.name} · ${d.projectType}`,
    replyTo: d.email,
    fields: {
      Name: d.name, Email: d.email, Phone: d.phone, Company: d.company,
      "Project type": d.projectType, Budget: d.budget, Timeline: d.timeline, Description: d.description,
    },
  }),
});
