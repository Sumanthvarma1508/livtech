import { z } from "zod";
import { createLeadRoute, f } from "@/lib/server/lead-route";

export const POST = createLeadRoute({
  name: "newsletter",
  success: "Successfully subscribed to our newsletter.",
  limit: 3,
  schema: z.object({ email: f.email, name: f.name.optional() }),
  toLead: (d) => ({
    subject: `Newsletter signup: ${d.email}`,
    fields: { Email: d.email, Name: d.name },
  }),
});
