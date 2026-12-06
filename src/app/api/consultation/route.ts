import { z } from "zod";
import { createLeadRoute, f } from "@/lib/server/lead-route";

export const POST = createLeadRoute({
  name: "consultation",
  success: "Consultation request received! We'll confirm your slot within 2 hours.",
  schema: z.object({
    name: f.name,
    email: f.email,
    phone: f.phone.min(10),
    company: f.short.optional(),
    industry: f.short.min(1),
    projectType: f.short.min(1),
    budget: f.short.optional(),
    preferredDate: f.short.optional(),
    message: f.long.optional(),
  }),
  toLead: (d) => ({
    subject: `Consultation request: ${d.name}${d.preferredDate ? ` · ${d.preferredDate}` : ""}`,
    replyTo: d.email,
    fields: {
      Name: d.name, Email: d.email, Phone: d.phone, Company: d.company, Industry: d.industry,
      "Project type": d.projectType, Budget: d.budget, "Preferred date": d.preferredDate, Message: d.message,
    },
  }),
});
