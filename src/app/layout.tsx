import type { Metadata } from "next";
import type { ReactNode } from "react";
import favicon from "@/assets/images/logo/favicon.png";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";
import { homeContent } from "@/modules/home/content";
import "./globals.css";
import "@/components/sections/refrigerator-page.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: `${homeContent.seo.title} | ${siteConfig.brand}`,
    description: homeContent.seo.description,
    canonicalPath: "/",
    keywords: homeContent.seo.keywords,
  }),
  icons: {
    icon: {
      url: favicon.src,
      type: "image/png",
      sizes: `${favicon.width}x${favicon.height}`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
