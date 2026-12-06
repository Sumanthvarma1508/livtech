import { z } from "zod";
import { createLeadRoute, f } from "@/lib/server/lead-route";

export const POST = createLeadRoute({
  name: "contact",
  success: "Message received. We'll get back to you within 24 hours.",
  schema: z.object({
    name: f.name,
    email: f.email,
    phone: f.phone.optional(),
    company: f.short.optional(),
    service: f.short.optional(),
    message: f.long.min(20),
  }),
  toLead: (d) => ({
    subject: `New enquiry: ${d.name}${d.service ? ` · ${d.service}` : ""}`,
    replyTo: d.email,
    fields: { Name: d.name, Email: d.email, Phone: d.phone, Company: d.company, Service: d.service, Message: d.message },
  }),
});
