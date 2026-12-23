import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Blocks all crawling while the site is still placeholder content.
 * TODO: flip to allow once the real content, domain and legal pages are in,
 * and remove `robots` from the metadata in app/layout.tsx at the same time.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
    sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
  };
}
