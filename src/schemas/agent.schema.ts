
import { z } from "zod";

export const agentRequestSchema = z.object({
  body: z.object({
    message: z.string().min(1, "Message is required"),
    sessionId: z.string().optional(),
  }),
});
