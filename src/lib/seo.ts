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
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}
