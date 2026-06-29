import { z } from "zod";

/** Validation schema for the contact form. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(80, { message: "That name is a little too long." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Please enter your email." })
    .email({ message: "Please enter a valid email address." }),
  subject: z
    .string()
    .trim()
    .max(120, { message: "Please keep the subject under 120 characters." })
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, { message: "Please add a few more details (10+ characters)." })
    .max(2000, { message: "Please keep your message under 2000 characters." }),
  // Honeypot: real users never fill this; bots often do.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
