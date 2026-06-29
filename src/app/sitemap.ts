import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

// Generated to public/sitemap.xml during static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Single-page site — one canonical entry. Use a fixed date to keep the
  // static build deterministic (Date.now() is unavailable at build here).
  return [
    {
      url: siteConfig.url,
      lastModified: "2026-06-29",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
