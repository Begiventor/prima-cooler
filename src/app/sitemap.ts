import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { chillerServices } from "@/modules/services/chiller";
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
      url: new URL("/chiller", domain).toString(),
      changeFrequency: "monthly",
      priority: 0.8,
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
    {
      url: new URL("/kontak-kami", domain).toString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  return [
    ...publicPages,
    ...chillerServices.map((service) => ({
      url: new URL(`/layanan/${service.slug}`, domain).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...freezerServices.map((service) => ({
      url: new URL(`/layanan/${service.slug}`, domain).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
