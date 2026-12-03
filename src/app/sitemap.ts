import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { chillerServices } from "@/modules/services/chiller";

const buildDate = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = siteConfig.domain;
  if (!domain) {
    return [];
  }

  const routes = [
    { path: "/", priority: 1 },
    { path: "/chiller", priority: 0.8 },
    ...chillerServices.map((service) => ({
      path: `/layanan/${service.slug}`,
      priority: 0.6,
    })),
  ] as const;

  return routes.map(({ path, priority }) => ({
    url: new URL(path, domain).toString(),
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority,
  }));
}
