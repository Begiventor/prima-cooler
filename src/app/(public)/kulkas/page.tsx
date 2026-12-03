import type { Metadata } from "next";
import refrigeratorTechnician from "@/assets/images/refrigerator/teknisi-kulkas.jpg";
import { RefrigeratorPage } from "@/components/sections/refrigerator-page";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";

const title = "Jasa Service Kulkas Profesional Jabodetabek | Prima Cooler";
const description =
  "Jasa service kulkas 1 pintu, 2 pintu, Side by Side, dan inverter. Konsultasikan keluhan kulkas Anda langsung kepada Prima Cooler melalui WhatsApp.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  canonicalPath: "/kulkas",
  keywords: [
    "jasa service kulkas",
    "service kulkas Jabodetabek",
    "service kulkas 2 pintu",
    "service kulkas side by side",
    "service kulkas inverter",
  ],
  ogImage: refrigeratorTechnician.src,
});

function createStructuredData() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jasa Service Kulkas Profesional",
    description,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Jabodetabek",
    },
  };

  if (!siteConfig.domain) {
    return service;
  }

  const homeUrl = new URL("/", siteConfig.domain).toString();
  const pageUrl = new URL("/kulkas", siteConfig.domain).toString();

  return [
    service,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Kulkas",
          item: pageUrl,
        },
      ],
    },
  ];
}

export default function RefrigeratorServicePage() {
  const structuredData = createStructuredData();

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
      <RefrigeratorPage />
    </>
  );
}
