import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { colleges } from "@/content/colleges";
import { guides } from "@/content/guides";
import { legalPages } from "@/content/legal";

/**
 * `lastModified` is a fixed constant, not `new Date()`. Cache Components treats
 * the clock as an unstable value during prerender, which would push this route
 * to on-demand rendering. Bump it when the content files change materially.
 */
const LAST_MODIFIED = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/colleges",
    "/courses",
    "/exams",
    "/calendar",
    "/fee-structure",
    "/partners",
    "/guides",
    "/faq",
    "/careers",
    "/contact",
    "/enquiry",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...colleges.map((c) => ({
      url: `${base}/colleges/${c.slug}`,
      lastModified: LAST_MODIFIED,
      priority: 0.6,
    })),
    ...guides.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: LAST_MODIFIED,
      priority: 0.5,
    })),
    ...legalPages.map((p) => ({
      url: `${base}/legal/${p.slug}`,
      lastModified: LAST_MODIFIED,
      priority: 0.2,
    })),
  ];
}
