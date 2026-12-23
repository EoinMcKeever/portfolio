import { z } from "zod";
export const reasons = [
  "Career opportunity",
  "Project collaboration",
  "Technical discussion",
  "General enquiry",
  "Other",
] as const;
const lineBreaks = /[\r\n]/;
export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100)
    .refine((v) => !lineBreaks.test(v) && !v.includes("\0"), "Use a single line."),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  reason: z.enum(reasons, { error: "Choose a reason." }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000)
    .refine((v) => !v.includes("\0"), "Remove invalid characters."),
  website: z.string().max(0),
});
export type Enquiry = z.infer<typeof contactSchema>;
