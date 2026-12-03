import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import freezerTechnician from "@/assets/images/freezer/teknisi-freezer.jpg";
import { FreezerPage } from "@/components/sections/freezer-page";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";
import { freezerServices } from "@/modules/freezer/data";

interface FreezerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return freezerServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FreezerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = freezerServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Layanan tidak ditemukan | Prima Cooler",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: `Service ${service.title} Jabodetabek | Prima Cooler`,
    description: service.seoDescription,
    canonicalPath: `/layanan/${service.slug}`,
    keywords: [
      `service ${service.title.toLowerCase()}`,
      "service freezer Jabodetabek",
      "jasa service freezer",
    ],
    ogImage: freezerTechnician.src,
  });
}

function createStructuredData(
  serviceName: string,
  description: string,
  servicePath: string,
) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Service ${serviceName}`,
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
        {
          "@type": "ListItem",
          position: 3,
          name: serviceName,
          item: new URL(servicePath, siteConfig.domain).toString(),
        },
      ],
    },
  ];
}

export default function FreezerDetailPage({ params }: FreezerDetailPageProps) {
  return (
    <Suspense
      fallback={
        <main
          aria-busy="true"
          className="mx-auto min-h-screen max-w-5xl px-6 py-16 text-brand-gray-700"
        >
          Memuat detail layanan...
        </main>
      }
    >
      <FreezerDetailContent params={params} />
    </Suspense>
  );
}

async function FreezerDetailContent({ params }: FreezerDetailPageProps) {
  const { slug } = await params;
  const service = freezerServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            createStructuredData(
              service.title,
              service.seoDescription,
              `/layanan/${service.slug}`,
            ),
          ),
        }}
        type="application/ld+json"
      />
      <FreezerPage service={service} />
    </>
  );
}
