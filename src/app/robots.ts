import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteConfig.domain
      ? { sitemap: new URL("/sitemap.xml", siteConfig.domain).toString() }
      : {}),
  };
}
