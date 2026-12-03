import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: readonly string[];
  ogImage?: string;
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
