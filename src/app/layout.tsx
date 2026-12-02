import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";
import "@/components/sections/refrigerator-page.css";

export const metadata: Metadata = createPageMetadata({
  title: `${siteConfig.brand} | Company Profile`,
  description: `Website ${siteConfig.brand}.`,
  canonicalPath: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
