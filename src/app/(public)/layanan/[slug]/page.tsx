import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChillerBookingButton } from "@/components/sections/ChillerBookingButton";
import { ChillerBookingProvider } from "@/components/sections/ChillerBookingProvider";
import { ChillerSiteFooter } from "@/components/shared/ChillerSiteFooter";
import { ChillerSiteHeader } from "@/components/shared/ChillerSiteHeader";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { chillerServices, getChillerService } from "@/modules/services/chiller";

interface ChillerDetailPageProps {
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
  return chillerServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ChillerDetailPageProps) {
  const { slug } = await params;
  const service = getChillerService(slug);

  if (!service) {
    return createPageMetadata({
      title: "Layanan Chiller | Prima Cooler",
      description: "Informasi layanan perbaikan chiller Prima Cooler.",
    });
  }

  return createPageMetadata({
    title: `Service ${service.title} | Prima Cooler`,
    description: service.seoDescription,
    canonicalPath: `/layanan/${service.slug}`,
    keywords: [`service ${service.title.toLowerCase()}`, "service chiller"],
    ogImage: service.image,
  });
}

export default async function ChillerDetailPage({
  params,
}: ChillerDetailPageProps) {
  const { slug } = await params;
  const service = getChillerService(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Chiller", path: "/chiller" },
    { name: service.title, path: `/layanan/${service.slug}` },
  ]);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Service ${service.title}`,
    description: service.seoDescription,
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
  };

  return (
    <ChillerBookingProvider>
      <ChillerSiteHeader />
      <main>
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbJsonLd),
          }}
          type="application/ld+json"
        />
        <script
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
          type="application/ld+json"
        />
        <section className="detail-hero">
          <div className="page-container">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              <Link href="/chiller">Chiller</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <div className="detail-hero__grid">
              <div>
                <p className="eyebrow">Layanan Chiller</p>
                <h1>Service {service.title}</h1>
                <p className="detail-hero__description">{service.detail}</p>
                <ChillerBookingButton
                  initialServiceSlug={service.slug}
                  label="Konsultasikan Keluhan"
                  variant="green"
                />
              </div>
              <div className="detail-hero__image">
                <Image
                  alt={service.imageAlt}
                  className="image-cover"
                  fetchPriority="high"
                  height={377}
                  priority
                  src={service.image}
                  width={700}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="section section--white">
          <div className="page-container detail-content">
            <div>
              <p className="eyebrow">Informasi Layanan</p>
              <h2>Mengenal {service.title}</h2>
              <p>{service.detail}</p>
            </div>
            <aside className="detail-checklist">
              <h2>Informasi yang bisa disiapkan</h2>
              <ul>
                {service.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <ChillerBookingButton
                initialServiceSlug={service.slug}
                label="Pilih Keluhan"
                variant="primary"
              />
            </aside>
          </div>
        </section>
        <section className="section section--tint">
          <div className="page-container detail-related">
            <div>
              <p className="eyebrow">Layanan Lain</p>
              <h2>Jenis Chiller Lainnya</h2>
            </div>
            <ul>
              {chillerServices
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link href={`/layanan/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
            </ul>
            <Link className="text-link" href="/chiller">
              Kembali ke halaman Chiller
            </Link>
          </div>
        </section>
      </main>
      <ChillerSiteFooter />
    </ChillerBookingProvider>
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
