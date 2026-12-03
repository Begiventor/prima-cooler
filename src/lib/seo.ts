import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: readonly string[];
  ogImage?: string;
}

export function isConfiguredBusinessValue(value: string): boolean {
  return value.trim().length > 0 && !/^\[[A-Z0-9_]+\]$/.test(value.trim());
}

export function createBreadcrumbJsonLd(
  breadcrumbs: readonly { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => {
      const itemUrl =
        siteConfig.domain &&
        new URL(breadcrumb.path, siteConfig.domain).toString();

      return {
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.name,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    }),
  };
}

export function serializeJsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function createPageMetadata({
  title,
  description,
  canonicalPath,
  keywords,
  ogImage,
}: PageSeoMeta): Metadata {
  const canonicalUrl =
    siteConfig.domain && canonicalPath
      ? new URL(canonicalPath, siteConfig.domain).toString()
      : undefined;
  const ogImageUrl =
    siteConfig.domain && ogImage
      ? new URL(ogImage, siteConfig.domain).toString()
      : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    ...(keywords ? { keywords: [...keywords] } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "id_ID",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}
