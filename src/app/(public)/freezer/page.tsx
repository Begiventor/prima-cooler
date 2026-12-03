import type { Metadata } from "next";
import freezerTechnician from "@/assets/images/freezer/teknisi-freezer.jpg";
import { FreezerPage } from "@/components/sections/freezer-page";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";

const title = "Jasa Service Freezer Profesional Jabodetabek | Prima Cooler";
const description =
  "Jasa service freezer chest, upright, showcase, dan box mini. Konsultasikan keluhan unit Anda kepada Prima Cooler melalui WhatsApp.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  canonicalPath: "/freezer",
  keywords: [
    "jasa service freezer",
    "service freezer panggilan",
    "service freezer Jabodetabek",
    "service freezer chest",
    "service freezer upright",
    "service freezer showcase",
  ],
  ogImage: freezerTechnician.src,
});

function createStructuredData() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jasa Service Freezer Profesional",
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
          item: new URL("/", siteConfig.domain).toString(),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Freezer",
          item: new URL("/freezer", siteConfig.domain).toString(),
        },
      ],
    },
  ];
}

export default function FreezerServicePage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createStructuredData()),
        }}
        type="application/ld+json"
      />
      <FreezerPage />
    </>
  );
}
