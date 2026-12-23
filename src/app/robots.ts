import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!origin) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: origin + "/sitemap.xml",
  };
}
