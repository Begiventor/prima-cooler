import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { freezerServices } from "@/modules/freezer/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = siteConfig.domain;

  if (!domain) {
    return [];
  }

  const publicPages: MetadataRoute.Sitemap = [
    {
      url: new URL("/", domain).toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/kulkas", domain).toString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/freezer", domain).toString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  return [
    ...publicPages,
    ...freezerServices.map((service) => ({
      url: new URL(`/layanan/${service.slug}`, domain).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
