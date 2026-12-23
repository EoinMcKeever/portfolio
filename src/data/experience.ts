import { z } from "zod";

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const job = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    company: z.string().min(1),
    title: z.string().min(1),
    start: month,
    end: month.nullable(),
    overview: z.string().min(1),
    work: z.array(z.string().min(1)).min(1),
    tools: z.array(z.string().min(1)).min(1),
  })
  .refine((entry) => !entry.end || entry.end >= entry.start, "Check employment dates");

export const roles = z
  .array(job)
  .parse([
    {
      id: "acumis",
      company: "Acumis Technology",
      title: "Network Administrator",
      start: "2024-12",
      end: "2026-01",
      overview:
        "I supported the people running day-to-day operations as well as the servers and services they relied on.",
      work: [
        "Replaced a legacy Microsoft Access application, from gathering requirements and migrating data to training the people who used it.",
        "Managed Microsoft 365 and domain cutovers, diagnosed DNS issues and rolled out BitLocker across roughly 100 endpoints.",
      ],
      tools: ["Microsoft 365", "Windows Server", "DNS", "BitLocker", "AWS"],
    },
    {
      id: "easyaccrue",
      company: "EasyAccrue",
      title: "Full Stack Developer",
      start: "2022-08",
      end: "2024-09",
      overview:
        "I moved from enterprise reporting into SaaS product development, building features for an accounting platform in Dublin.",
      work: [
        "Developed Python and React features from product requirements.",
        "Integrated Stripe subscriptions with signature-verified webhooks, managing paid access, failed payments, grace periods and restoration of service.",
        "Tested payment workflows using Postman and Stripe sandbox environments, resolving integration issues before production deployment.",
      ],
      tools: ["Python", "React", "Stripe", "REST APIs", "Webhooks", "Postman", "Jira"],
    },
    {
      id: "morgan-stanley",
      company: "Morgan Stanley",
      title: "Backend Developer",
      start: "2020-07",
      end: "2022-05",
      overview: "I worked on the backend of a global transaction reporting system in Glasgow.",
      work: [
        "Wrote Java mapping logic to convert transaction records into the fields required for regulatory reporting.",
        "Used SQL queries and binary data extraction to trace discrepancies back to the source records.",
      ],
      tools: ["Java", "SQL", "Regulatory reporting", "Jira"],
    },
  ])
  .sort((a, b) => b.start.localeCompare(a.start));

const date = new Intl.DateTimeFormat("en-IE", { month: "short", year: "numeric", timeZone: "UTC" });
export function formatMonth(value: string | null) {
  return value ? date.format(new Date(value + "-01T00:00:00Z")) : "Present";
}
