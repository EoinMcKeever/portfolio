import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";
import { navigation } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    "/",
    ...navigation.map((item) => item.href),
    ...projects.map((p) => "/projects/" + p.slug),
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
