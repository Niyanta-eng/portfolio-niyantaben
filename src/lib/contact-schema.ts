import { z } from "zod";

/** Every contact-form message goes to this one inbox, and only this one. */
export const CONTACT_TO = "niyanta.patoliya95@gmail.com";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.email(),
  subject: z.string().trim().min(1).max(120),
  message: z.string().trim().min(1).max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
