import type { MetadataRoute } from "next";
import { disallowedRobotsPaths } from "@/lib/indexation";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: disallowedRobotsPaths
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
