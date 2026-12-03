import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.domain) {
    return [];
  }

  return [
    {
      url: new URL("/", siteConfig.domain).toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/kulkas", siteConfig.domain).toString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
