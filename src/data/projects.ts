import { z } from "zod";
import { profile } from "./profile";

export const technologies = [
  "Docker",
  "GitHub Actions",
  "Coolify",
  "FastAPI",
  "Python",
  "GHCR",
  "Tailscale",
] as const;
export const projectSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: z.enum(["DevOps", "Software", "Data", "AI", "Business intelligence"]),
  stack: z.array(z.enum(technologies)).min(1),
  status: z.enum(["In progress", "Completed"]),
  published: z.boolean(),
  featured: z.boolean(),
  source: z.url({ protocol: /^https$/ }),
});
export type Project = z.infer<typeof projectSchema>;
export function publishedProjects(records: unknown) {
  const projects = z.array(projectSchema).parse(records);
  if (new Set(projects.map((p) => p.slug)).size !== projects.length)
    throw Error("Duplicate project slug");
  return projects.filter((p) => p.published);
}

export const projects = publishedProjects([
  {
    slug: "git-push-cd-pipeline",
    title: "Automated CI/CD Pipeline",
    summary:
      "A push to GitHub tests a FastAPI service, packages it in Docker and deploys it to a separate host. The last check confirms exactly which commit is running.",
    category: "DevOps",
    stack: ["Docker", "GitHub Actions", "Coolify", "FastAPI"],
    status: "In progress",
    published: true,
    featured: true,
    source: profile.github + "/git-push-cd-pipeline",
  },
]);
export function getFeatured() {
  const project = projects.find((p) => p.featured);
  if (!project) throw Error("A published flagship project is required");
  return project;
}
export function lookup(slug: string) {
  return projects.find((p) => p.slug === slug);
}
export function filterProjects(items: Project[], category: string, technology: string) {
  return items.filter(
    (p) =>
      (!category || p.category === category) &&
      (!technology || p.stack.some((t) => t === technology)),
  );
}
