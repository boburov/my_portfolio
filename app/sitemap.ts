import type { MetadataRoute } from "next";

import { projects } from "./data/projects";
import { profile } from "./data/site";

// No lastmod: projects have no real modified date yet, and a fake one is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/start-project", "/contact", "/blog"];

  return [
    ...pages.map((path) => ({ url: `${profile.siteUrl}${path}` })),
    ...projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.slug}` })),
  ];
}
