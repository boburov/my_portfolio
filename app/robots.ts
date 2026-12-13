import type { MetadataRoute } from "next";

import { profile } from "./data/site";

// Cloudflare's managed robots.txt (AI-crawler rules) is prepended to this at the edge.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${profile.siteUrl}/sitemap.xml`,
  };
}
